import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock, Star, ShieldCheck, Truck } from "lucide-react";
import { Layout } from "@/components/Layout";
import { categories, menuItems, offers, restaurants, reviews } from "@/data/restaurants";
import heroImg from "@/assets/hero-food.jpg";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  const featured = menuItems.filter((m) => m.featured);
  return (
    <Layout>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-warm-gradient opacity-[0.08]" />
        <div className="mx-auto grid max-w-7xl gap-10 px-6 pt-16 pb-20 md:grid-cols-2 md:pt-24 md:pb-28">
          <div className="flex flex-col justify-center">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              🔥 Hot & fresh today
            </span>
            <h1 className="mt-5 font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
              Cozy meals,<br />
              <span className="text-warm-gradient">delivered warm.</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg text-muted-foreground">
              FreshBite brings your neighbourhood's best kitchens to your door — from wood-fired pizza to buddha bowls, in under 30 minutes.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/restaurants" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition hover:brightness-105">
                Order now <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/about" className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold hover:bg-secondary">
                Our story
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2"><Clock className="h-4 w-4 text-primary" /> 25-min avg delivery</div>
              <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-primary" /> Contactless & safe</div>
              <div className="flex items-center gap-2"><Star className="h-4 w-4 text-primary" /> 4.8 average rating</div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-warm-gradient opacity-20 blur-2xl" />
            <img src={heroImg} width={1600} height={1000} alt="A warm spread of pizza, burger and salad on wood" className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-card" />
            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-card p-4 shadow-card md:block">
              <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Order arriving</div>
              <div className="mt-1 font-display text-2xl font-bold">12 min</div>
              <div className="mt-1 text-xs text-muted-foreground">Truffle Tagliatelle · Bella Napoli</div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="mx-auto max-w-7xl px-6">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="font-display text-3xl font-bold md:text-4xl">Craving something?</h2>
          <Link to="/restaurants" className="text-sm font-semibold text-primary hover:underline">See all</Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
          {categories.map((c) => (
            <Link key={c.id} to="/restaurants" search={{ q: c.name } as never} className="group flex flex-col items-center gap-2 rounded-2xl border border-border bg-card p-5 text-center shadow-card transition hover:-translate-y-1 hover:border-primary/40">
              <span className="text-4xl transition group-hover:scale-110">{c.emoji}</span>
              <span className="text-sm font-semibold">{c.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* OFFERS */}
      <section className="mx-auto mt-20 max-w-7xl px-6">
        <h2 className="mb-8 font-display text-3xl font-bold md:text-4xl">Today's special offers</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {offers.map((o) => (
            <div key={o.code} className="relative overflow-hidden rounded-3xl border border-primary/20 bg-warm-gradient p-7 text-primary-foreground shadow-card">
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/15 blur-2xl" />
              <div className="text-xs font-semibold uppercase tracking-wider opacity-90">Code · {o.code}</div>
              <div className="mt-2 font-display text-2xl font-bold">{o.title}</div>
              <div className="mt-2 text-sm opacity-90">{o.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED DISHES */}
      <section className="mx-auto mt-20 max-w-7xl px-6">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="font-display text-3xl font-bold md:text-4xl">Featured dishes</h2>
            <p className="mt-1 text-muted-foreground">Loved by our community this week.</p>
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((m) => (
            <Link key={m.id} to="/product/$id" params={{ id: m.id }} className="group overflow-hidden rounded-3xl border border-border bg-card shadow-card transition hover:-translate-y-1 hover:border-primary/40">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={m.image} loading="lazy" alt={m.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                <div className="absolute left-3 top-3 flex gap-1">
                  {m.tags.slice(0, 2).map((t) => (
                    <span key={t} className="rounded-full bg-background/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-foreground shadow-sm">{t}</span>
                  ))}
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-bold">{m.name}</h3>
                  <span className="flex items-center gap-1 text-sm text-muted-foreground"><Star className="h-3.5 w-3.5 fill-primary text-primary" />{m.rating}</span>
                </div>
                <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{m.description}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-display text-xl font-bold text-primary">₹{Math.round((m.price) * 83)}</span>
                  <span className="text-xs font-semibold text-primary group-hover:underline">View →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* RESTAURANTS PREVIEW */}
      <section className="mx-auto mt-20 max-w-7xl px-6">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="font-display text-3xl font-bold md:text-4xl">Top restaurants near you</h2>
          <Link to="/restaurants" className="text-sm font-semibold text-primary hover:underline">Browse all</Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {restaurants.slice(0, 3).map((r) => (
            <Link key={r.id} to="/restaurants/$id" params={{ id: r.id }} className="group overflow-hidden rounded-3xl border border-border bg-card shadow-card transition hover:-translate-y-1">
              <div className="aspect-video overflow-hidden">
                <img src={r.image} loading="lazy" alt={r.name} className="h-full w-full object-cover transition group-hover:scale-105" />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-bold">{r.name}</h3>
                  <span className="flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-sm text-primary"><Star className="h-3.5 w-3.5 fill-primary" />{r.rating}</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{r.cuisine} · {r.deliveryTime}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* REVIEWS */}
      <section className="mx-auto mt-20 max-w-7xl px-6">
        <h2 className="mb-8 font-display text-3xl font-bold md:text-4xl">What our customers say</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {reviews.map((r) => (
            <div key={r.name} className="rounded-3xl border border-border bg-card p-6 shadow-card">
              <div className="flex text-primary">{Array.from({ length: r.rating }).map((_, i) => (<Star key={i} className="h-4 w-4 fill-primary" />))}</div>
              <p className="mt-3 text-sm leading-relaxed text-foreground/80">"{r.text}"</p>
              <div className="mt-4 text-sm font-semibold">{r.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto mt-24 max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-[2rem] bg-brand-dark p-10 text-cream md:p-16">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary/40 blur-3xl" />
          <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <div className="flex items-center gap-2 text-primary"><Truck className="h-5 w-5" /><span className="text-xs font-semibold uppercase tracking-wider">Free delivery over ₹2000</span></div>
              <h2 className="mt-3 font-display text-4xl font-bold md:text-5xl">Hungry? We're 25 minutes away.</h2>
            </div>
            <Link to="/restaurants" className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow hover:brightness-105">
              Start your order <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
