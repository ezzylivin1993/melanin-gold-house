import { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import { productBySlug, karatPrice, DEFAULT_KARAT } from "../data/shop";
import { readJson, writeJson } from "./storage";

const CartContext = createContext(null);
const KEY = "mgh-bag-v1";

// Restore a saved bag, dropping retired pieces and refreshing prices.
function restore() {
  const saved = readJson(KEY, []);
  if (!Array.isArray(saved)) return [];
  return saved
    .map((i) => {
      const p = productBySlug(i?.slug);
      if (!p) return null;
      return { ...i, karat: i.karat || DEFAULT_KARAT, price: karatPrice(p.price, i.karat), image: p.image, qty: Math.max(1, Math.min(10, Number(i.qty) || 1)) };
    })
    .filter(Boolean);
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(restore);
  const [open, setOpen] = useState(false);

  useEffect(() => { writeJson(KEY, items); }, [items]);

  // Keep several tabs in sync.
  useEffect(() => {
    const onStorage = (e) => { if (e.key === KEY) setItems(restore()); };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const add = useCallback((item) => {
    setItems((prev) => {
      const key = [item.slug, item.metal, item.stone, item.length, item.gift || ""].join("|");
      const found = prev.find((i) => i.key === key);
      if (found) return prev.map((i) => (i.key === key ? { ...i, qty: Math.min(10, i.qty + item.qty) } : i));
      return [...prev, { ...item, key }];
    });
    setOpen(true);
  }, []);

  const setQty = useCallback((key, qty) => {
    setItems((prev) =>
      qty <= 0 ? prev.filter((i) => i.key !== key) : prev.map((i) => (i.key === key ? { ...i, qty: Math.min(10, qty) } : i)),
    );
  }, []);

  const remove = useCallback((key) => setItems((prev) => prev.filter((i) => i.key !== key)), []);
  const clear = useCallback(() => setItems([]), []);

  const value = useMemo(() => {
    const count = items.reduce((n, i) => n + i.qty, 0);
    const subtotal = items.reduce((n, i) => n + i.qty * i.price, 0);
    return { items, count, subtotal, add, setQty, remove, clear, open, setOpen };
  }, [items, open, add, setQty, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
