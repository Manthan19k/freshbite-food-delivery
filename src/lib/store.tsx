import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { MenuItem } from "@/data/restaurants";

export type CartItem = { item: MenuItem; qty: number };
export type Order = {
  id: string;
  createdAt: string;
  items: CartItem[];
  total: number;
  address: string;
  deliveryTime: string;
  status: "Preparing" | "On the way" | "Delivered";
};
export type Address = { id: string; label: string; line: string };
export type User = { email: string; name: string };

type StoreState = {
  cart: CartItem[];
  wishlist: string[];
  orders: Order[];
  addresses: Address[];
  user: User | null;
  coupon: { code: string; discount: number } | null;
};

type Store = StoreState & {
  addToCart: (item: MenuItem, qty?: number) => void;
  removeFromCart: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clearCart: () => void;
  toggleWishlist: (id: string) => void;
  placeOrder: (o: Omit<Order, "id" | "createdAt" | "status">) => Order;
  addAddress: (a: Omit<Address, "id">) => void;
  removeAddress: (id: string) => void;
  login: (u: User) => void;
  logout: () => void;
  applyCoupon: (code: string, discount: number) => void;
  clearCoupon: () => void;
};

const KEY = "freshbite-store-v1";

const initial: StoreState = {
  cart: [],
  wishlist: [],
  orders: [],
  addresses: [],
  user: null,
  coupon: null,
};

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<StoreState>(initial);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setState({ ...initial, ...JSON.parse(raw) });
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem(KEY, JSON.stringify(state));
  }, [state, hydrated]);

  const store: Store = {
    ...state,
    addToCart: (item, qty = 1) =>
      setState((s) => {
        const existing = s.cart.find((c) => c.item.id === item.id);
        if (existing)
          return {
            ...s,
            cart: s.cart.map((c) =>
              c.item.id === item.id ? { ...c, qty: c.qty + qty } : c
            ),
          };
        return { ...s, cart: [...s.cart, { item, qty }] };
      }),
    removeFromCart: (id) =>
      setState((s) => ({ ...s, cart: s.cart.filter((c) => c.item.id !== id) })),
    setQty: (id, qty) =>
      setState((s) => ({
        ...s,
        cart:
          qty <= 0
            ? s.cart.filter((c) => c.item.id !== id)
            : s.cart.map((c) => (c.item.id === id ? { ...c, qty } : c)),
      })),
    clearCart: () => setState((s) => ({ ...s, cart: [], coupon: null })),
    toggleWishlist: (id) =>
      setState((s) => ({
        ...s,
        wishlist: s.wishlist.includes(id)
          ? s.wishlist.filter((w) => w !== id)
          : [...s.wishlist, id],
      })),
    placeOrder: (o) => {
      const order: Order = {
        ...o,
        id: `FB${Date.now().toString(36).toUpperCase()}`,
        createdAt: new Date().toISOString(),
        status: "Preparing",
      };
      setState((s) => ({ ...s, orders: [order, ...s.orders], cart: [], coupon: null }));
      return order;
    },
    addAddress: (a) =>
      setState((s) => ({
        ...s,
        addresses: [...s.addresses, { ...a, id: crypto.randomUUID() }],
      })),
    removeAddress: (id) =>
      setState((s) => ({ ...s, addresses: s.addresses.filter((a) => a.id !== id) })),
    login: (u) => setState((s) => ({ ...s, user: u })),
    logout: () => setState((s) => ({ ...s, user: null })),
    applyCoupon: (code, discount) => setState((s) => ({ ...s, coupon: { code, discount } })),
    clearCoupon: () => setState((s) => ({ ...s, coupon: null })),
  };

  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore outside provider");
  return s;
}

export const cartSubtotal = (cart: CartItem[]) =>
  cart.reduce((acc, c) => acc + c.item.price * c.qty, 0);
