import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, LogOut, MapPin, Package, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Layout } from "@/components/Layout";
import { findItem } from "@/data/restaurants";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/account")({
  component: AccountPage,
  head: () => ({ meta: [{ title: "Your account — FreshBite" }] }),
});

const TABS = ["Orders", "Addresses", "Wishlist", "Profile"] as const;
type Tab = (typeof TABS)[number];

function AccountPage() {
  const { user, logout, orders, addresses, addAddress, removeAddress, wishlist, toggleWishlist } = useStore();
  const [tab, setTab] = useState<Tab>("Orders");
  const [label, setLabel] = useState("");
  const [line, setLine] = useState("");

  if (!user) {
    return (
      <Layout>
        <section className="mx-auto max-w-md px-6 py-24 text-center">
          <h1 className="font-display text-3xl font-bold">Sign in required</h1>
          <p className="mt-2 text-muted-foreground">Log in to view orders and saved addresses.</p>
          <Link to="/auth" className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow-glow">Sign in</Link>
        </section>
      </Layout>
    );
  }

  const wishItems = wishlist.map((id) => findItem(id)).filter(Boolean);

  return (
    <Layout>
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-4xl font-bold md:text-5xl">Hi, {user.name} 👋</h1>
            <p className="mt-1 text-muted-foreground">{user.email}</p>
          </div>
          <button onClick={() => { logout(); toast.success("Signed out"); }} className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold hover:border-destructive/40 hover:text-destructive">
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>

        <div className="mt-8 flex gap-2 overflow-x-auto rounded-full bg-secondary p-1 text-sm font-bold">
          {TABS.map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`whitespace-nowrap rounded-full px-5 py-2 ${tab === t ? "bg-primary text-primary-foreground shadow-glow" : "text-secondary-foreground"}`}>{t}</button>
          ))}
        </div>

        <div className="mt-8">
          {tab === "Orders" && (
            <div className="space-y-4">
              {orders.length === 0 && <Empty icon={<Package className="h-6 w-6" />} title="No orders yet" cta="Browse restaurants" to="/restaurants" />}
              {orders.map((o) => (
                <div key={o.id} className="rounded-3xl border border-border bg-card p-6 shadow-card">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Order #{o.id}</div>
                      <div className="mt-1 font-display text-xl font-bold">₹{Math.round((o.total) * 83)}</div>
                    </div>
                    <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">{o.status}</span>
                  </div>
                  <div className="mt-4 text-sm text-muted-foreground">
                    {o.items.map(({ item, qty }) => `${qty}× ${item.name}`).join(" · ")}
                  </div>
                  <div className="mt-2 text-xs text-muted-foreground">Delivery: {o.deliveryTime} — {o.address}</div>
                  <div className="mt-4 flex items-center gap-2">
                    <span className="h-2 flex-1 overflow-hidden rounded-full bg-secondary">
                      <span className="block h-full w-1/3 rounded-full bg-warm-gradient" />
                    </span>
                    <span className="text-xs font-semibold text-muted-foreground">Tracking (simulated)</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "Addresses" && (
            <div className="grid gap-4 md:grid-cols-2">
              {addresses.map((a) => (
                <div key={a.id} className="flex items-start justify-between gap-3 rounded-3xl border border-border bg-card p-5 shadow-card">
                  <div>
                    <div className="flex items-center gap-2 font-display text-lg font-bold"><MapPin className="h-4 w-4 text-primary" />{a.label}</div>
                    <div className="mt-1 text-sm text-muted-foreground">{a.line}</div>
                  </div>
                  <button onClick={() => removeAddress(a.id)} className="text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
                </div>
              ))}
              <form onSubmit={(e) => { e.preventDefault(); if (!label || !line) return; addAddress({ label, line }); setLabel(""); setLine(""); toast.success("Address saved"); }} className="rounded-3xl border border-dashed border-border p-5">
                <div className="flex items-center gap-2 text-sm font-semibold"><Plus className="h-4 w-4" /> New address</div>
                <input value={label} onChange={(e) => setLabel(e.target.value)} placeholder="Label (Home, Work…)" className="mt-3 w-full rounded-2xl border border-border bg-background px-4 py-2.5 text-sm" />
                <input value={line} onChange={(e) => setLine(e.target.value)} placeholder="Street, city" className="mt-2 w-full rounded-2xl border border-border bg-background px-4 py-2.5 text-sm" />
                <button className="mt-3 w-full rounded-full bg-primary py-2.5 text-sm font-bold text-primary-foreground shadow-glow">Save</button>
              </form>
            </div>
          )}

          {tab === "Wishlist" && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {wishItems.length === 0 && <div className="col-span-full"><Empty icon={<Heart className="h-6 w-6" />} title="No favourites yet" cta="Discover dishes" to="/restaurants" /></div>}
              {wishItems.map((m) => m && (
                <div key={m.id} className="overflow-hidden rounded-3xl border border-border bg-card shadow-card">
                  <img src={m.image} alt={m.name} className="aspect-video w-full object-cover" />
                  <div className="p-4">
                    <h3 className="font-display text-lg font-bold">{m.name}</h3>
                    <div className="mt-2 flex items-center justify-between">
                      <Link to="/product/$id" params={{ id: m.id }} className="text-sm font-semibold text-primary">View →</Link>
                      <button onClick={() => toggleWishlist(m.id)} className="text-xs font-semibold text-muted-foreground hover:text-destructive">Remove</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "Profile" && (
            <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Name" value={user.name} />
                <Field label="Email" value={user.email} />
                <Field label="Total orders" value={String(orders.length)} />
                <Field label="Saved addresses" value={String(addresses.length)} />
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border bg-background/60 p-4">
      <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mt-1 font-semibold">{value}</div>
    </div>
  );
}

function Empty({ icon, title, cta, to }: { icon: React.ReactNode; title: string; cta: string; to: string }) {
  return (
    <div className="rounded-3xl border border-dashed border-border p-12 text-center">
      <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-primary/15 text-primary">{icon}</div>
      <p className="mt-4 font-display text-lg font-bold">{title}</p>
      <Link to={to} className="mt-4 inline-flex rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-glow">{cta}</Link>
    </div>
  );
}
