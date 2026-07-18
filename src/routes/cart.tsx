import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Layout } from "@/components/Layout";
import { offers } from "@/data/restaurants";
import { cartSubtotal, useStore } from "@/lib/store";

export const Route = createFileRoute("/cart")({
  component: CartPage,
  head: () => ({ meta: [{ title: "Cart — FreshBite" }] }),
});

function CartPage() {
  const { cart, setQty, removeFromCart, coupon, applyCoupon, clearCoupon } = useStore();
  const [code, setCode] = useState("");
  const subtotal = cartSubtotal(cart);
  const delivery = subtotal > 2000 || subtotal === 0 ? 0 : 40/83;
  const discount = coupon ? subtotal * coupon.discount : 0;
  const total = Math.max(0, subtotal - discount + delivery);

  const redeem = () => {
    const match = offers.find((o) => o.code.toLowerCase() === code.trim().toLowerCase());
    if (!match) return toast.error("Invalid coupon code");
    applyCoupon(match.code, match.discount);
    toast.success(`Applied ${match.code}`);
  };

  return (
    <Layout>
      <section className="mx-auto max-w-7xl px-6 py-12">
        <h1 className="font-display text-4xl font-bold md:text-5xl">Your cart</h1>
        {cart.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-dashed border-border p-16 text-center">
            <div className="text-6xl">🍽️</div>
            <p className="mt-4 text-muted-foreground">Your cart is empty.</p>
            <Link to="/restaurants" className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow-glow">Browse restaurants</Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px]">
            <div className="space-y-4">
              {cart.map(({ item, qty }) => (
                <div key={item.id} className="flex gap-4 rounded-3xl border border-border bg-card p-4 shadow-card">
                  <img src={item.image} alt={item.name} className="h-24 w-24 rounded-2xl object-cover" />
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-lg font-bold">{item.name}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-1">{item.description}</p>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} className="text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex items-center gap-1 rounded-full border border-border p-1">
                        <button onClick={() => setQty(item.id, qty - 1)} className="grid h-8 w-8 place-items-center rounded-full hover:bg-secondary"><Minus className="h-3.5 w-3.5" /></button>
                        <span className="w-7 text-center text-sm font-bold">{qty}</span>
                        <button onClick={() => setQty(item.id, qty + 1)} className="grid h-8 w-8 place-items-center rounded-full hover:bg-secondary"><Plus className="h-3.5 w-3.5" /></button>
                      </div>
                      <span className="font-display text-lg font-bold text-primary">₹{Math.round(((item.price * qty)) * 83)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <aside className="h-fit rounded-3xl border border-border bg-card p-6 shadow-card">
              <h3 className="font-display text-xl font-bold">Order summary</h3>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>₹{Math.round((subtotal) * 83)}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Delivery</span><span>{delivery === 0 ? "Free" : `₹${Math.round(delivery * 83)}`}</span></div>
                {coupon && (
                  <div className="flex justify-between text-primary">
                    <span>Coupon {coupon.code}</span>
                    <span>-₹{Math.round((discount) * 83)}</span>
                  </div>
                )}
                <div className="mt-3 flex justify-between border-t border-border pt-3 font-display text-lg font-bold">
                  <span>Total</span><span>₹{Math.round((total) * 83)}</span>
                </div>
              </div>

              <div className="mt-5">
                {coupon ? (
                  <button onClick={clearCoupon} className="w-full rounded-full border border-border py-2 text-sm">Remove coupon</button>
                ) : (
                  <div className="flex gap-2">
                    <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Coupon code" className="flex-1 rounded-full border border-border bg-background px-4 py-2 text-sm" />
                    <button onClick={redeem} className="rounded-full bg-secondary px-4 py-2 text-sm font-bold hover:bg-accent">Apply</button>
                  </div>
                )}
                <p className="mt-2 text-xs text-muted-foreground">Try: WELCOME10 · WEEKEND20</p>
              </div>

              <Link to="/checkout" className="mt-5 flex w-full items-center justify-center rounded-full bg-primary py-3 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-glow hover:brightness-105">
                Checkout
              </Link>
            </aside>
          </div>
        )}
      </section>
    </Layout>
  );
}
