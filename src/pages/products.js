import { useState } from 'react';
import { useStore, baht } from '../store.js';

export default function Products() {
  const { products, addToCart } = useStore();
  const [justAdded, setJustAdded] = useState(null);

  const add = (id) => {
    addToCart(id);
    setJustAdded(id);
    setTimeout(() => setJustAdded((cur) => (cur === id ? null : cur)), 1000);
  };

  return (
    <section>
      <h1>สินค้า</h1>
      {products.length === 0 && <p className="muted">ยังไม่มีสินค้า ไปเพิ่มที่หน้าแอดมิน</p>}
      <div className="grid">
        {products.map((p) => (
          <article key={p.id} className="card">
            <div className="thumb">
              {p.image ? <img src={p.image} alt={p.name} /> : <span>ไม่มีรูป</span>}
            </div>
            <h3>{p.name}</h3>
            <p className="price">{baht(p.price)}</p>
            <button className="btn" onClick={() => add(p.id)}>
              {justAdded === p.id ? 'เพิ่มแล้ว ✓' : 'ใส่ตะกร้า'}
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
