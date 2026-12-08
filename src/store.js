import { createContext, useContext, useEffect, useState } from 'react';

const DEFAULT_PRODUCTS = [
  { id: 1, name: 'เสื้อยืดดำ', price: 299, image: '' },
  { id: 2, name: 'หมวกแก๊ป', price: 199, image: '' },
  { id: 3, name: 'สติกเกอร์ชุดใหญ่', price: 59, image: '' },
];

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function usePersisted(key, fallback) {
  const [value, setValue] = useState(() => load(key, fallback));
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* ignore */
    }
  }, [key, value]);
  return [value, setValue];
}

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [products, setProducts] = usePersisted('shop.products', DEFAULT_PRODUCTS);
  const [cart, setCart] = usePersisted('shop.cart', []); // [{id, qty}]

  const addProduct = ({ name, price, image }) =>
    setProducts((ps) => [
      ...ps,
      { id: Date.now(), name: name.trim(), price: Number(price), image: image.trim() },
    ]);

  const removeProduct = (id) => {
    setProducts((ps) => ps.filter((p) => p.id !== id));
    setCart((c) => c.filter((i) => i.id !== id));
  };

  const addToCart = (id) =>
    setCart((c) =>
      c.some((i) => i.id === id)
        ? c.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i))
        : [...c, { id, qty: 1 }]
    );

  const setQty = (id, qty) =>
    setCart((c) =>
      qty <= 0 ? c.filter((i) => i.id !== id) : c.map((i) => (i.id === id ? { ...i, qty } : i))
    );

  const clearCart = () => setCart([]);

  // รายการในตะกร้าพร้อมข้อมูลสินค้า (ตัดรายการที่สินค้าถูกลบแล้ว)
  const cartItems = cart
    .map((i) => ({ ...i, product: products.find((p) => p.id === i.id) }))
    .filter((i) => i.product);
  const cartCount = cartItems.reduce((n, i) => n + i.qty, 0);
  const cartTotal = cartItems.reduce((n, i) => n + i.qty * i.product.price, 0);

  return (
    <StoreContext.Provider
      value={{
        products, addProduct, removeProduct,
        cartItems, cartCount, cartTotal, addToCart, setQty, clearCart,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => useContext(StoreContext);

export const baht = (n) => `฿${n.toLocaleString('th-TH')}`;
