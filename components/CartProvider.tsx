"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { activeProducts, type Product } from "@/lib/products";

export interface CartLine {
  product: Product;
  qty: number;
}

interface CartContextValue {
  lines: CartLine[];
  count: number;
  total: number;
  add: (productId: string) => void;
  remove: (productId: string) => void;
  setQty: (productId: string, qty: number) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "sareevibes-cart-v1";

type CartState = Record<string, number>;

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<CartState>({});
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setState(JSON.parse(raw) as CartState);
    } catch {
      // ignore corrupt storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state, hydrated]);

  const add = useCallback((productId: string) => {
    setState((s) => ({ ...s, [productId]: (s[productId] ?? 0) + 1 }));
  }, []);

  const remove = useCallback((productId: string) => {
    setState((s) => {
      const next = { ...s };
      delete next[productId];
      return next;
    });
  }, []);

  const setQty = useCallback(
    (productId: string, qty: number) => {
      if (qty <= 0) {
        remove(productId);
      } else {
        setState((s) => ({ ...s, [productId]: qty }));
      }
    },
    [remove],
  );

  const clear = useCallback(() => setState({}), []);

  const value = useMemo<CartContextValue>(() => {
    const lines = Object.entries(state)
      .map(([id, qty]) => {
        const product = activeProducts.find((p) => p.id === id);
        return product ? { product, qty } : null;
      })
      .filter((l): l is CartLine => l !== null);
    return {
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      total: lines.reduce((n, l) => n + l.qty * l.product.price, 0),
      add,
      remove,
      setQty,
      clear,
    };
  }, [state, add, remove, setQty, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
