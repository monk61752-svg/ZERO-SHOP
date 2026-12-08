import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const Ctx = createContext(null);

const SEED = [
  { id: 'p1', name: 'เสื้อยืดดำ', price: 290, desc: 'ผ้าคอตตอน ใส่สบาย' },
  { id: 'p2', name: 'หมวกแก๊ปดำ', price: 190, desc: 'ปรับขนาดได้' },
  { id: 'p3', name: 'กระเป๋าผ้าดำ', price: 150, desc: 'ใส่ของได้เยอะ' },
];

function load(key, fallback) {
  try {
    const v = JSON.parse(localStorage.getItem(key));
    return v ?? fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ไม่มี storage ก็ใช้แบบในหน่วยความจำต่อไป */
  }
}

export function ShopProvider({ children }) {
  const [products, setProducts] = useState(() => load('products', SEED));
  const [cart, setCart] = useState(() => load('cart', [])); // [{ id, qty }]

  useEffect(() => save('products', products), [products]);
  useEffect(() => save('cart', cart), [cart]);

  const items = useMemo(
    () =>
      cart
        .map((c) => {
          const p = products.find((x) => x.id === c.id);
          return p ? { ...p, qty: c.qty } : null;
        })
        .filter(Boolean),
    [cart, products]
  );

  const count = items.reduce((n, i) => n + i.qty, 0);
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);

  const value = {
    products,
    items,
    count,
    total,
    addToCart: (id) =>
      setCart((c) =>
        c.some((x) => x.id === id)
          ? c.map((x) => (x.id === id ? { ...x, qty: x.qty + 1 } : x))
          : [...c, { id, qty: 1 }]
      ),
    setQty: (id, qty) =>
      setCart((c) =>
        qty <= 0
          ? c.filter((x) => x.id !== id)
          : c.map((x) => (x.id === id ? { ...x, qty } : x))
      ),
    removeFromCart: (id) => setCart((c) => c.filter((x) => x.id !== id)),
    clearCart: () => setCart([]),
    addProduct: ({ name, price, desc }) =>
      setProducts((p) => [...p, { id: 'p' + Date.now(), name, price, desc }]),
    updateProduct: (id, patch) =>
      setProducts((p) => p.map((x) => (x.id === id ? { ...x, ...patch } : x))),
    deleteProduct: (id) => setProducts((p) => p.filter((x) => x.id !== id)),
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useShop = () => useContext(Ctx);

export const baht = (n) => '฿' + Number(n).toLocaleString('th-TH');
