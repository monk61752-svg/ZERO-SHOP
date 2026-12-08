import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="hero">
      <h1>ไม่พบหน้า</h1>
      <p>ขออภัย ไม่พบหน้าที่คุณต้องการ</p>
      <Link to="/" className="btn">กลับหน้าแรก</Link>
    </section>
  );
}
