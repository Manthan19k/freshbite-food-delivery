import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Clock, Heart, Star } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { Layout } from "@/components/Layout";
import { MenuItemSkeleton } from "@/components/Skeleton";
import { findRestaurant, itemsByRestaurant, type DietTag } from "@/data/restaurants";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/restaurants/$id")({
  loader: ({ params }) => {
    const r = findRestaurant(params.id);
    if (!r) throw notFound();
    return { restaurant: r };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.restaurant.name} — FreshBite` : "Menu — FreshBite" },
      { name: "description", content: loaderData?.restaurant.description ?? "Menu" },
    ],
  }),
  component: RestaurantPage,
});

const TAGS: DietTag[] = ["Veg", "Non-Veg", "Vegan", "Gluten-Free"];

function RestaurantPage() {
  const { restaurant } = Route.useLoaderData();
  const items = itemsByRestaurant(restaurant.id);
  const { addToCart, wishlist, toggleWishlist } = useStore();
  const [filters, setFilters] = useState<Set<DietTag>>(new Set());
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 700);
    return () => clearTimeout(t);
  }, [restaurant.id]);

  const filtered = useMemo(() => {
    if (filters.size === 0) return items;
    return items.filter((i) => [...filters].every((f) => i.tags.includes(f)));
  }, [items, filters]);

  const toggle = (t: DietTag) => {
    const s = new Set(filters);
    s.has(t) ? s.delete(t) : s.add(t);
    setFilters(s);
  };

  return (
    <Layout>
      <div className="relative h-64 md:h-80">
        <img src={restaurant.image} alt={restaurant.name} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/85 via-brand-dark/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-6 pb-8 text-cream">
          <h1 className="font-display text-4xl font-bold md:text-5xl">{restaurant.name}</h1>
          <p className="mt-1 text-cream/85">{restaurant.description}</p>
          <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
            <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-primary text-primary" />{restaurant.rating}</span>
            <span>{restaurant.cuisine}</span>
            <span className="flex items-center gap-1"><Clock className="h-4 w-4" />{restaurant.deliveryTime}</span>
            <span>{"₹".repeat(restaurant.priceLevel)}</span>
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <span className="text-sm font-semibold text-muted-foreground">Dietary:</span>
          {TAGS.map((t) => (
            <button key={t} onClick={() => toggle(t)} className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider transition ${filters.has(t) ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-accent"}`}>{t}</button>
          ))}
          {filters.size > 0 && <button onClick={() => setFilters(new Set())} className="text-xs font-semibold text-primary underline">Clear</button>}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {isLoading ? (
            Array.from({ length: 6 }).map((_, i) => <MenuItemSkeleton key={i} />)
          ) : (
            filtered.map((m) => {
              const wished = wishlist.includes(m.id);
              return (
                <div key={m.id} className="group relative overflow-hidden rounded-3xl border border-border bg-card shadow-card transition hover:-translate-y-1">
                  <Link to="/product/$id" params={{ id: m.id }} className="block">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img src={m.image} loading="lazy" alt={m.name} className="h-full w-full object-cover transition group-hover:scale-105" />
                    </div>
                  </Link>
                  <button onClick={() => { toggleWishlist(m.id); toast.success(wished ? "Removed from wishlist" : "Added to wishlist"); }} className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-background/90 shadow-sm transition hover:bg-background">
                    <Heart className={`h-4 w-4 ${wished ? "fill-primary text-primary" : "text-foreground/70"}`} />
                  </button>
                  <div className="p-5">
                    <div className="flex flex-wrap gap-1">
                      {m.tags.map((t) => <span key={t} className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-secondary-foreground">{t}</span>)}
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold">{m.name}</h3>
                    <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{m.description}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="font-display text-xl font-bold text-primary">₹{Math.round((m.price) * 83)}</span>
                      <button onClick={() => { addToCart(m); toast.success(`${m.name} added to cart`); }} className="rounded-full bg-primary px-4 py-2 text-xs font-bold uppercase tracking-wider text-primary-foreground shadow-glow transition hover:brightness-105">
                        Add +
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>
    </Layout>
  );
}
