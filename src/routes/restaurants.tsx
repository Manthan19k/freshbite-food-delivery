import { createFileRoute, Link } from "@tanstack/react-router";
import { Star } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Layout } from "@/components/Layout";
import { RestaurantCardSkeleton } from "@/components/Skeleton";
import { restaurants } from "@/data/restaurants";

export const Route = createFileRoute("/restaurants")({
  component: RestaurantsPage,
  head: () => ({
    meta: [
      { title: "Restaurants — FreshBite" },
      { name: "description", content: "Browse local restaurants and filter by cuisine, rating, and price." },
    ],
  }),
});

function RestaurantsPage() {
  const [cuisine, setCuisine] = useState<string>("All");
  const [minRating, setMinRating] = useState(0);
  const [price, setPrice] = useState<number | 0>(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 700);
    return () => clearTimeout(t);
  }, []);


  const cuisines = useMemo(() => ["All", ...Array.from(new Set(restaurants.map((r) => r.cuisine)))], []);

  const filtered = restaurants.filter((r) =>
    (cuisine === "All" || r.cuisine === cuisine) &&
    r.rating >= minRating &&
    (price === 0 || r.priceLevel === price)
  );

  return (
    <Layout>
      <section className="mx-auto max-w-7xl px-6 pt-14">
        <h1 className="font-display text-4xl font-bold md:text-5xl">Restaurants</h1>
        <p className="mt-2 text-muted-foreground">Handpicked kitchens in your neighbourhood.</p>

        <div className="mt-8 flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-card">
          <div className="flex flex-wrap gap-2">
            {cuisines.map((c) => (
              <button key={c} onClick={() => setCuisine(c)} className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${cuisine === c ? "bg-primary text-primary-foreground shadow-glow" : "bg-secondary text-secondary-foreground hover:bg-accent"}`}>
                {c}
              </button>
            ))}
          </div>
          <div className="ml-auto flex flex-wrap items-center gap-3 text-sm">
            <label className="flex items-center gap-2">
              <span className="text-muted-foreground">Min rating</span>
              <select value={minRating} onChange={(e) => setMinRating(Number(e.target.value))} className="rounded-full border border-border bg-background px-3 py-1.5">
                <option value={0}>Any</option><option value={4}>4.0+</option><option value={4.5}>4.5+</option><option value={4.7}>4.7+</option>
              </select>
            </label>
            <label className="flex items-center gap-2">
              <span className="text-muted-foreground">Price</span>
              <select value={price} onChange={(e) => setPrice(Number(e.target.value) as 0 | 1 | 2 | 3)} className="rounded-full border border-border bg-background px-3 py-1.5">
                <option value={0}>Any</option><option value={1}>₹</option><option value={2}>₹₹</option><option value={3}>₹₹₹</option>
              </select>
            </label>
          </div>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {isLoading ? (
            Array.from({ length: 6 }).map((_, i) => <RestaurantCardSkeleton key={i} />)
          ) : (
            <>
              {filtered.map((r) => (
                <Link key={r.id} to="/restaurants/$id" params={{ id: r.id }} className="group overflow-hidden rounded-3xl border border-border bg-card shadow-card transition hover:-translate-y-1 hover:border-primary/40">
                  <div className="aspect-video overflow-hidden">
                    <img src={r.image} loading="lazy" alt={r.name} className="h-full w-full object-cover transition group-hover:scale-105" />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-lg font-bold">{r.name}</h3>
                      <span className="flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-sm text-primary"><Star className="h-3.5 w-3.5 fill-primary" />{r.rating}</span>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{r.cuisine} · {"₹".repeat(r.priceLevel)} · {r.deliveryTime}</p>
                    <p className="mt-2 line-clamp-2 text-sm text-foreground/70">{r.description}</p>
                  </div>
                </Link>
              ))}
              {filtered.length === 0 && (
                <div className="col-span-full rounded-2xl border border-dashed border-border p-10 text-center text-muted-foreground">
                  No restaurants match your filters.
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </Layout>
  );
}
