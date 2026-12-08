import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.js';
import Home from './pages/home.js';
import Products from './pages/products.js';
import Cart from './pages/cart.js';
import Admin from './pages/admin.js';
import NotFound from './pages/notfound.js';
import { SHOP } from './config.js';

export default function App() {
  return (
    <div style={{ '--theme': SHOP.color }}>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}
