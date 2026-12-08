import { Link } from 'react-router-dom';
import { SHOP } from '../config.js';

export default function Home() {
  return (
    <section className="hero">
      <h1>{SHOP.name}</h1>
      <p>{SHOP.tagline}</p>
      <Link to="/products" className="btn">ดูสินค้าทั้งหมด</Link>
    </section>
  );
}
