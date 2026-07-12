"use client";

import {
  createContext, useContext, useEffect, useMemo, useReducer, type ReactNode,
} from "react";
import type { Product } from "@/lib/catalog";

export interface CartItem {
  slug: string;
  name: string;
  /** unit price in USD — only priced products can enter the cart */
  price: number;
  image: string | null;
  sku: string | null;
  qty: number;
}

interface CartState {
  items: CartItem[];
}

type CartAction =
  | { type: "hydrate"; state: CartState }
  | { type: "add"; product: Product; qty: number }
  | { type: "remove"; slug: string }
  | { type: "setQty"; slug: string; qty: number }
  | { type: "clear" };

const STORAGE_KEY = "afri-cart-v1";

function reducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "hydrate":
      return action.state;
    case "add": {
      const { product, qty } = action;
      if (product.price == null) return state;
      const existing = state.items.find((i) => i.slug === product.slug);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.slug === product.slug ? { ...i, qty: Math.min(i.qty + qty, 99) } : i,
          ),
        };
      }
      return {
        items: [
          ...state.items,
          {
            slug: product.slug,
            name: product.name,
            price: product.price,
            image: product.image,
            sku: product.sku,
            qty: Math.min(qty, 99),
          },
        ],
      };
    }
    case "remove":
      return { items: state.items.filter((i) => i.slug !== action.slug) };
    case "setQty":
      if (action.qty <= 0) return { items: state.items.filter((i) => i.slug !== action.slug) };
      return {
        items: state.items.map((i) =>
          i.slug === action.slug ? { ...i, qty: Math.min(action.qty, 99) } : i,
        ),
      };
    case "clear":
      return { items: [] };
  }
}

interface CartContextValue {
  items: CartItem[];
  count: number;
  subtotal: number;
  add: (product: Product, qty?: number) => void;
  remove: (slug: string) => void;
  setQty: (slug: string, qty: number) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { items: [] });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartState;
        if (Array.isArray(parsed.items)) dispatch({ type: "hydrate", state: parsed });
      }
    } catch {
      // corrupted storage — start with an empty cart
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // storage unavailable (private mode) — cart lives in memory only
    }
  }, [state]);

  const value = useMemo<CartContextValue>(() => {
    const count = state.items.reduce((n, i) => n + i.qty, 0);
    const subtotal = state.items.reduce((n, i) => n + i.price * i.qty, 0);
    return {
      items: state.items,
      count,
      subtotal,
      add: (product, qty = 1) => dispatch({ type: "add", product, qty }),
      remove: (slug) => dispatch({ type: "remove", slug }),
      setQty: (slug, qty) => dispatch({ type: "setQty", slug, qty }),
      clear: () => dispatch({ type: "clear" }),
    };
  }, [state]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
