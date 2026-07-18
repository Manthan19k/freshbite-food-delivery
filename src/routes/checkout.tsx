import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { CreditCard, Wallet, Banknote, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Layout } from "@/components/Layout";
import { cartSubtotal, useStore } from "@/lib/store";

export const Route = createFileRoute("/checkout")({
  component: CheckoutPage,
  head: () => ({ meta: [{ title: "Checkout — FreshBite" }] }),
});

const SLOTS = ["ASAP (25-35 min)", "In 1 hour", "In 2 hours", "Tonight, 7:30 PM"];
const METHODS = [
  { id: "card", label: "Credit / Debit Card", icon: CreditCard },
  { id: "wallet", label: "Digital Wallet", icon: Wallet },
  { id: "cod", label: "Cash on Delivery", icon: Banknote },
];

function CheckoutPage() {
  const nav = useNavigate();
  const { cart, coupon, placeOrder } = useStore();
  const [address, setAddress] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [method, setMethod] = useState("card");
  const [slot, setSlot] = useState(SLOTS[0]);
  const [placed, setPlaced] = useState<string | null>(null);

  const subtotal = cartSubtotal(cart);
  const delivery = subtotal > 2000 || subtotal === 0 ? 0 : 40/83;
  const discount = coupon ? subtotal * coupon.discount : 0;
  const total = Math.max(0, subtotal - discount + delivery);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cart.length) return toast.error("Your cart is empty");
    if (!name || !address || !phone) return toast.error("Please fill in delivery details");
    const order = placeOrder({ items: cart, total, address: `${name} · ${address} · ${phone}`, deliveryTime: slot });
    setPlaced(order.id);
    toast.success("Order placed!");
  };

  if (placed) {
    return (
      <Layout>
        <section className="mx-auto max-w-2xl px-6 py-20 text-center">
          <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-primary/15 text-primary"><CheckCircle2 className="h-10 w-10" /></div>
          <h1 className="mt-6 font-display text-4xl font-bold">Order confirmed!</h1>
          <p className="mt-3 text-muted-foreground">Your order <b>#{placed}</b> is being prepared. Estimated arrival: <b>{slot}</b>.</p>
          <div className="mt-8 flex justify-center gap-3">
            <button onClick={() => nav({ to: "/account" })} className="rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow-glow">Track order</button>
            <button onClick={() => nav({ to: "/restaurants" })} className="rounded-full border border-border px-6 py-3 text-sm font-bold">Order more</button>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="mx-auto max-w-7xl px-6 py-12">
        <h1 className="font-display text-4xl font-bold md:text-5xl">Checkout</h1>
        <form onSubmit={submit} className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
          <div className="space-y-6">
            <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
              <h2 className="font-display text-xl font-bold">Delivery details</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className="rounded-2xl border border-border bg-background px-4 py-3 text-sm" />
                <input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone" className="rounded-2xl border border-border bg-background px-4 py-3 text-sm" />
                <input required value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Street address, city" className="rounded-2xl border border-border bg-background px-4 py-3 text-sm sm:col-span-2" />
              </div>
            </div>

            <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
              <h2 className="font-display text-xl font-bold">Delivery time</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {SLOTS.map((s) => (
                  <button type="button" key={s} onClick={() => setSlot(s)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${slot === s ? "bg-primary text-primary-foreground shadow-glow" : "bg-secondary text-secondary-foreground hover:bg-accent"}`}>{s}</button>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
              <h2 className="font-display text-xl font-bold">Payment method</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {METHODS.map((m) => {
                  const Icon = m.icon;
                  const active = method === m.id;
                  return (
                    <button type="button" key={m.id} onClick={() => setMethod(m.id)} className={`flex items-center gap-3 rounded-2xl border p-4 text-left text-sm font-semibold transition ${active ? "border-primary bg-primary/10 text-primary" : "border-border hover:border-primary/40"}`}>
                      <Icon className="h-5 w-5" /> {m.label}
                    </button>
                  );
                })}
              </div>
              {method === "card" && (
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <input placeholder="Card number" className="rounded-2xl border border-border bg-background px-4 py-3 text-sm sm:col-span-2" />
                  <input placeholder="MM / YY" className="rounded-2xl border border-border bg-background px-4 py-3 text-sm" />
                  <input placeholder="CVC" className="rounded-2xl border border-border bg-background px-4 py-3 text-sm" />
                  <p className="text-xs text-muted-foreground sm:col-span-2">Simulated payment — no real charge is made.</p>
                </div>
              )}
            </div>
          </div>

          <aside className="h-fit rounded-3xl border border-border bg-card p-6 shadow-card">
            <h3 className="font-display text-xl font-bold">Order summary</h3>
            <div className="mt-4 space-y-2 text-sm">
              {cart.map(({ item, qty }) => (
                <div key={item.id} className="flex justify-between">
                  <span className="text-muted-foreground">{qty} × {item.name}</span>
                  <span>₹{Math.round(((item.price * qty)) * 83)}</span>
                </div>
              ))}
              <div className="mt-3 border-t border-border pt-3" />
              <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>₹{Math.round((subtotal) * 83)}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Delivery</span><span>{delivery === 0 ? "Free" : `₹${Math.round(delivery * 83)}`}</span></div>
              {coupon && <div className="flex justify-between text-primary"><span>Coupon {coupon.code}</span><span>-₹{Math.round((discount) * 83)}</span></div>}
              <div className="mt-3 flex justify-between border-t border-border pt-3 font-display text-lg font-bold">
                <span>Total</span><span>₹{Math.round((total) * 83)}</span>
              </div>
            </div>
            <button type="submit" className="mt-5 w-full rounded-full bg-primary py-3 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-glow hover:brightness-105">
              Place order
            </button>
          </aside>
        </form>
      </section>
    </Layout>
  );
}
