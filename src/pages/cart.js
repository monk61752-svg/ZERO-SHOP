import { Link } from 'react-router-dom';
import { useStore, baht } from '../store.js';

export default function Cart() {
  const { cartItems, cartTotal, setQty, clearCart } = useStore();

  if (cartItems.length === 0) {
    return (
      <section>
        <h1>ตะกร้าสินค้า</h1>
        <p className="muted">ตะกร้ายังว่างอยู่</p>
        <Link to="/products" className="btn">ไปเลือกสินค้า</Link>
      </section>
    );
  }

  return (
    <section>
      <h1>ตะกร้าสินค้า</h1>
      <ul className="rows">
        {cartItems.map(({ id, qty, product }) => (
          <li key={id} className="row">
            <span className="grow">{product.name}</span>
            <span className="muted">{baht(product.price)}</span>
            <span className="qty">
              <button onClick={() => setQty(id, qty - 1)} aria-label="ลดจำนวน">−</button>
              <b>{qty}</b>
              <button onClick={() => setQty(id, qty + 1)} aria-label="เพิ่มจำนวน">+</button>
            </span>
            <span className="sum">{baht(product.price * qty)}</span>
            <button className="link-danger" onClick={() => setQty(id, 0)}>ลบ</button>
          </li>
        ))}
      </ul>
      <div className="total">
        <span>รวมทั้งหมด</span>
        <strong>{baht(cartTotal)}</strong>
      </div>
      <div className="actions">
        <button className="btn ghost" onClick={clearCart}>ล้างตะกร้า</button>
        <button className="btn" onClick={() => alert('ยังไม่ได้ต่อระบบชำระเงิน')}>สั่งซื้อ</button>
      </div>
    </section>
  );
}
