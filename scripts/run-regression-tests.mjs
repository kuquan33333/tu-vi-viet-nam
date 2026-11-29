import {spawn} from 'node:child_process';

const files=process.argv.slice(2);
if(files.length===0){console.error('No regression files supplied.');process.exit(2);}
const concurrency=3;
let cursor=0,failed=0;
async function worker(){
 while(true){
  const index=cursor++;
  if(index>=files.length)return;
  const file=files[index];
  process.stdout.write('\\n=== regression '+file+' ===\\n');
  const code=await new Promise(resolve=>{
   const child=spawn(process.execPath,['--import','tsx',file],{stdio:'inherit',env:process.env});
   child.once('error',error=>{console.error(error);resolve(1);});
   child.once('close',value=>resolve(value??1));
  });
  if(code!==0){failed++;process.stderr.write('FAILED '+file+' (exit '+code+')\\n');}
 }
}
await Promise.all(Array.from({length:Math.min(concurrency,files.length)},()=>worker()));
if(failed){console.error(failed+' regression file(s) failed.');process.exitCode=1;}
else console.log('All '+files.length+' regression files passed with '+concurrency+' workers.');
