import {pageMetadata} from '@/lib/seo/metadata';
import FaceCaptureIntake from '@/components/FaceCaptureIntake';
export const metadata=pageMetadata({title:'Nhân Tướng Học AI – Bản đồ văn hóa và hình học khuôn mặt',description:'Tra cứu lịch sử thuật ngữ tướng pháp và nhập ảnh cục bộ có đồng ý rõ ràng. Không suy đoán tính cách, sức khỏe hay số phận.',path:'/nhan-tuong'});
export default function NhanTuongPage(){return <main className="site-wrap page-content">
 <section className="tool-hero"><div className="eyebrow">NHÂN TƯỚNG HỌC · VĂN HÓA VÀ HÌNH HỌC</div><h1 className="display-small">Bản đồ khuôn mặt trong thư tịch cổ</h1>
 <p className="lead" style={{maxWidth:820}}>Tìm hiểu thuật ngữ lịch sử và hình học tương đối của các mốc trên khuôn mặt. Công cụ không đọc tính cách, trí tuệ, sức khỏe, đạo đức, tài chính hay số phận từ ảnh.</p></section>
 <FaceCaptureIntake/>
 <section className="surface-card" style={{padding:24,marginTop:24}}><h2 className="display-small" style={{fontSize:23}}>Bản đồ tri thức lịch sử</h2><p className="lead" style={{fontSize:14}}>Kho tư liệu đang được xây dựng theo nguồn và dị bản. Những vị trí chưa xác minh từ sơ đồ gốc sẽ được ghi rõ là chưa chuẩn hóa, không tự đặt tọa độ.</p><a className="action-primary" href="/privacy">Đọc chính sách quyền riêng tư</a></section>
 </main>;}