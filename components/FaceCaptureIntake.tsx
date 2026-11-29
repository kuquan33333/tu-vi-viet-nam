'use client';
import {useCallback,useEffect,useRef,useState} from 'react';
const MAX_BYTES=10*1024*1024, MAX_EDGE=1280;
const TYPES=['image/jpeg','image/png','image/webp'];
type Preview={url:string;blob:Blob;width:number;height:number;source:'camera'|'file'};
type WorkerResponse={type:'result';id:number;backend:'webgl'|'cpu';faces:Array<{score:number;landmarks:number}>}|{type:'error';id:number;message:string};
function toJpeg(canvas:HTMLCanvasElement):Promise<Blob>{return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(new Error('Không thể xử lý ảnh.')),'image/jpeg',.9));}
async function prepareImage(file:File){
 const bitmap=await createImageBitmap(file);
 try{
  const scale=Math.min(1,MAX_EDGE/Math.max(bitmap.width,bitmap.height));
  const width=Math.max(1,Math.round(bitmap.width*scale)),height=Math.max(1,Math.round(bitmap.height*scale));
  const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
  const context=canvas.getContext('2d');if(!context)throw new Error('Không thể tạo vùng xử lý ảnh.');
  context.drawImage(bitmap,0,0,width,height);
  return {blob:await toJpeg(canvas),width,height};
 }finally{bitmap.close();}
}
export default function FaceCaptureIntake(){
 const video=useRef<HTMLVideoElement>(null),input=useRef<HTMLInputElement>(null),stream=useRef<MediaStream|null>(null),workerRef=useRef<Worker|null>(null),requestId=useRef(0),cameraRequest=useRef(0);
 const [cameraConsent,setCameraConsent]=useState(false),[imageConsent,setImageConsent]=useState(false);
 const [facing,setFacing]=useState<'user'|'environment'>('user'),[active,setActive]=useState(false);
 const [preview,setPreview]=useState<Preview|null>(null),[rotation,setRotation]=useState(0);
 const [message,setMessage]=useState('Chưa bật camera hoặc chọn ảnh.'),[error,setError]=useState(''),[busy,setBusy]=useState(false),[analysis,setAnalysis]=useState(''),[analysisBusy,setAnalysisBusy]=useState(false);
 const stopCamera=useCallback(()=>{cameraRequest.current+=1;stream.current?.getTracks().forEach(track=>track.stop());stream.current=null;if(video.current)video.current.srcObject=null;setActive(false);},[]);
 useEffect(()=>{
  const hidden=()=>{if(document.visibilityState==='hidden')stopCamera();};
  window.addEventListener('pagehide',stopCamera);document.addEventListener('visibilitychange',hidden);
  return()=>{window.removeEventListener('pagehide',stopCamera);document.removeEventListener('visibilitychange',hidden);stopCamera();workerRef.current?.terminate();workerRef.current=null;};
 },[stopCamera]);
 useEffect(()=>{if(active&&video.current&&stream.current){video.current.srcObject=stream.current;void video.current.play().catch(()=>setError('Không thể phát luồng camera.'));}},[active]);
 useEffect(()=>{if(preview?.url)return()=>URL.revokeObjectURL(preview.url);return undefined;},[preview]);
 async function startCamera(){
  setError('');if(!cameraConsent){setError('Cần đồng ý rõ ràng trước khi bật camera.');return;}
  if(!navigator.mediaDevices?.getUserMedia){setError('Trình duyệt không hỗ trợ camera; bạn vẫn có thể duyệt nội dung.');return;}
  stopCamera();
  const request=cameraRequest.current;
  try{const nextStream=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:facing},width:{ideal:1280},height:{ideal:960}}});
   if(request!==cameraRequest.current){nextStream.getTracks().forEach(track=>track.stop());return;}
   stream.current=nextStream;setActive(true);setMessage('Camera đã bật. Chỉ chụp khi bạn bấm nút thủ công.');}
  catch{setError('Không thể truy cập camera. Kiểm tra quyền trình duyệt hoặc tiếp tục không dùng camera.');}
 }
 async function capture(){
  const el=video.current;if(!el||el.readyState<2||!el.videoWidth||!el.videoHeight){setError('Camera chưa sẵn sàng để chụp.');return;}
  setBusy(true);try{
   const scale=Math.min(1,MAX_EDGE/Math.max(el.videoWidth,el.videoHeight)),canvas=document.createElement('canvas');
   canvas.width=Math.max(1,Math.round(el.videoWidth*scale));canvas.height=Math.max(1,Math.round(el.videoHeight*scale));
   const ctx=canvas.getContext('2d');if(!ctx)throw new Error('Không thể tạo vùng xử lý ảnh.');
   ctx.drawImage(el,0,0,canvas.width,canvas.height);const blob=await toJpeg(canvas);
   setPreview({url:URL.createObjectURL(blob),blob,width:canvas.width,height:canvas.height,source:'camera'});setRotation(0);setAnalysis('');
   setMessage('Ảnh chụp chỉ được giữ trong bộ nhớ trang; chưa có phân tích landmark.');stopCamera();
  }catch(e){setError(e instanceof Error?e.message:'Không thể chụp ảnh.');}finally{setBusy(false);}
 }
 async function chooseFile(file?:File){
  if(!file)return;setError('');
  if(!imageConsent){setError('Cần xác nhận quyền sử dụng ảnh trước khi chọn tệp.');return;}
  if(!TYPES.includes(file.type)){setError('Chỉ nhận JPEG, PNG hoặc WebP. HEIC chưa được hỗ trợ.');return;}
  if(file.size>MAX_BYTES){setError('Ảnh vượt giới hạn 10 MB.');return;}
  setBusy(true);try{const result=await prepareImage(file);setPreview({url:URL.createObjectURL(result.blob),blob:result.blob,width:result.width,height:result.height,source:'file'});setRotation(0);setAnalysis('');setMessage('Ảnh đã được thu nhỏ tối đa 1280 px và giữ trong bộ nhớ trang.');}
  catch(e){setError(e instanceof Error?e.message:'Không thể đọc ảnh.');}
  finally{setBusy(false);if(input.current)input.current.value='';}
 }
 async function analyzeLocal(){
  if(!preview||analysisBusy)return;
  const id=++requestId.current;setAnalysisBusy(true);setAnalysis('Đang tải mô hình FaceMesh cục bộ trong Worker…');setError('');
  try{
   let instance=workerRef.current;
   if(!instance){
    instance=new Worker(new URL('../workers/face-landmarker.worker.ts',import.meta.url),{type:'module'});
    workerRef.current=instance;
    instance.onmessage=(event:MessageEvent<WorkerResponse>)=>{
     const data=event.data;if(data.id!==requestId.current)return;
     if(data.type==='error'){setAnalysis(data.message);setAnalysisBusy(false);return;}
     const count=data.faces.length,points=data.faces.reduce((sum,face)=>sum+face.landmarks,0);
     setAnalysis(count===0?'Không phát hiện khuôn mặt trong ảnh. Hãy thử ảnh rõ hơn.':`Đã phát hiện ${count} khuôn mặt và ${points} mốc hình học (backend ${data.backend.toUpperCase()}). Không phân loại tính cách hoặc thuộc tính cá nhân.`);
     setAnalysisBusy(false);
    };
    instance.onerror=()=>{setAnalysis('Worker landmark gặp lỗi. Hãy thử lại hoặc dùng trình duyệt khác.');setAnalysisBusy(false);};
   }
   const bitmap=await createImageBitmap(preview.blob);
   instance.postMessage({type:'detect',id,bitmap},[bitmap]);
  }catch(cause){setAnalysis(cause instanceof Error?cause.message:'Không thể khởi tạo xử lý ảnh cục bộ.');setAnalysisBusy(false);}
 }
 return <section className="face-intake" aria-labelledby="face-intake-title">
  <div className="face-intake-grid">
   <div className="face-intake-panel">
    <p className="face-intake-eyebrow">NT-03 · NHẬP LIỆU CÓ ĐỒNG Ý</p><h2 id="face-intake-title">Chọn cách cung cấp ảnh</h2>
    <p className="face-intake-copy">Bạn có thể xem nội dung mà không bật camera. Camera chỉ khởi động sau khi bạn đồng ý và bấm nút bật.</p>
    <label className="face-intake-consent"><input type="checkbox" checked={cameraConsent} onChange={e=>{setCameraConsent(e.target.checked);if(!e.target.checked)stopCamera();}}/><span>Tôi là người trưởng thành, đồng ý bật camera cho mục đích tự sử dụng; không phân tích người khác nếu chưa có sự đồng ý rõ ràng của họ.</span></label>
    <div className="face-intake-controls"><label htmlFor="face-camera-facing">Camera</label>
     <select id="face-camera-facing" value={facing} onChange={e=>{setFacing(e.target.value as 'user'|'environment');stopCamera();}}><option value="user">Camera trước / webcam</option><option value="environment">Camera sau</option></select>
     <button type="button" className="face-intake-primary" onClick={()=>void startCamera()} disabled={!cameraConsent||active||busy}>Bật camera</button>
     <button type="button" className="face-intake-secondary" onClick={stopCamera} disabled={!active}>Tắt camera</button>
     <button type="button" className="face-intake-secondary" onClick={()=>void capture()} disabled={!active||busy}>Chụp thủ công</button>
    </div>
    <label className="face-intake-consent"><input type="checkbox" checked={imageConsent} onChange={e=>setImageConsent(e.target.checked)}/><span>Tôi xác nhận ảnh là của chính tôi hoặc tôi có quyền và sự đồng ý rõ ràng để sử dụng ảnh này.</span></label>
    <label className={'face-intake-file'+(!imageConsent?' is-disabled':'')}><span>Chọn ảnh JPEG, PNG hoặc WebP (tối đa 10 MB)</span><input ref={input} type="file" accept="image/jpeg,image/png,image/webp" disabled={!imageConsent||busy} onChange={e=>void chooseFile(e.target.files?.[0])}/></label>
    <p className="face-intake-status" role="status">{message}</p>{error&&<p className="face-intake-error" role="alert">{error}</p>}
   </div>
   <div className="face-intake-preview">
    {active&&<video ref={video} autoPlay muted playsInline aria-label="Xem trước camera của bạn"/>}
    {!active&&preview&&<img src={preview.url} alt="Ảnh đã chọn, hiển thị cục bộ" style={{transform:'rotate('+rotation+'deg)'}}/>}
    {!active&&!preview&&<div className="face-intake-placeholder"><span aria-hidden="true">◎</span><p>Chưa có ảnh</p><small>Không yêu cầu quyền camera để duyệt nội dung.</small></div>}
    {preview&&<div className="face-intake-preview-actions"><span>{preview.width} × {preview.height} px · {preview.source==='camera'?'Camera':'Tệp ảnh'}</span>
     <button type="button" onClick={()=>setRotation(v=>(v+90)%360)} disabled={busy}>Xoay xem trước 90°</button>
     <button type="button" onClick={()=>void analyzeLocal()} disabled={busy||analysisBusy}>Phân tích landmark cục bộ</button>
     <button type="button" onClick={()=>{requestId.current+=1;setPreview(null);setRotation(0);setAnalysis('');setAnalysisBusy(false);setMessage('Đã bỏ ảnh xem trước.');setError('');}} disabled={busy||analysisBusy}>Bỏ ảnh / chụp lại</button>
    </div>}
    {analysis&&<p className="face-intake-status" role="status">{analysis}</p>}
   </div>
  </div>
  <div className="face-intake-notice"><strong>Giới hạn checkpoint:</strong> chỉ tiếp nhận, thu nhỏ, xoay xem trước, chụp thủ công và chạy FaceMesh cục bộ trong Worker. Không lưu ảnh vào hồ sơ và không gửi ảnh ra mạng. Tự chụp tự động chưa được hỗ trợ. Rời trang hoặc chuyển tab nền sẽ dừng camera.</div>
 </section>;
}