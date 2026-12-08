import { useState } from 'react';
import { useStore, baht } from '../store.js';

const empty = { name: '', price: '', image: '' };

export default function Admin() {
  const { products, addProduct, removeProduct } = useStore();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');

  const change = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return setError('กรุณาใส่ชื่อสินค้า');
    const price = Number(form.price);
    if (!Number.isFinite(price) || price < 0 || form.price === '') return setError('ราคาไม่ถูกต้อง');
    setError('');
    addProduct(form);
    setForm(empty);
  };

  return (
    <section>
      <h1>จัดการร้าน (แอดมิน)</h1>

      <form className="form" onSubmit={submit}>
        <input placeholder="ชื่อสินค้า" value={form.name} onChange={change('name')} />
        <input placeholder="ราคา (บาท)" type="number" min="0" value={form.price} onChange={change('price')} />
        <input placeholder="ลิงก์รูป (ไม่บังคับ)" value={form.image} onChange={change('image')} />
        <button className="btn" type="submit">เพิ่มสินค้า</button>
      </form>
      {error && <p className="error">{error}</p>}

      <h2>สินค้าทั้งหมด ({products.length})</h2>
      <ul className="rows">
        {products.map((p) => (
          <li key={p.id} className="row">
            <span className="grow">{p.name}</span>
            <span className="muted">{baht(p.price)}</span>
            <button
              className="link-danger"
              onClick={() => confirm(`ลบ "${p.name}" ?`) && removeProduct(p.id)}
            >
              ลบ
            </button>
          </li>
        ))}
      </ul>
      <p className="muted small">ข้อมูลเก็บในเบราว์เซอร์นี้เท่านั้น และหน้านี้ยังไม่มีระบบล็อกอิน</p>
    </section>
  );
}
