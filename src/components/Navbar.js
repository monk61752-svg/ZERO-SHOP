import { NavLink, Link } from 'react-router-dom';
import { SHOP } from '../config.js';
import { useStore } from '../store.js';

export default function Navbar() {
  const { cartCount } = useStore();
  const links = [
    { to: '/', label: 'หน้าแรก' },
    { to: '/products', label: 'สินค้า' },
    { to: '/cart', label: cartCount ? `ตะกร้า (${cartCount})` : 'ตะกร้า' },
    { to: '/admin', label: 'แอดมิน' },
  ];

  return (
    <header className="navbar">
      <Link to="/" className="brand">{SHOP.name}</Link>
      <nav>
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.to === '/'}>
            {l.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
