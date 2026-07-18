import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ChevronLeft, Heart, Minus, Plus, Star } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Layout } from "@/components/Layout";
import { findItem, findRestaurant } from "@/data/restaurants";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/product/$id")({
  loader: ({ params }) => {
    const item = findItem(params.id);
    if (!item) throw notFound();
    return { item };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.item.name} — FreshBite` : "Dish" },
      { name: "description", content: loaderData?.item.description ?? "" },
    ],
  }),
  component: ProductPage,
});

function ProductPage() {
  const { item } = Route.useLoaderData();
  const restaurant = findRestaurant(item.restaurantId);
  const [qty, setQty] = useState(1);
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const wished = wishlist.includes(item.id);

  return (
    <Layout>
      <div className="mx-auto max-w-7xl px-6 pt-8">
        <Link to="/restaurants/$id" params={{ id: item.restaurantId }} className="inline-flex items-center gap-1 text-sm font-semibold text-muted-foreground hover:text-primary">
          <ChevronLeft className="h-4 w-4" /> Back to {restaurant?.name}
        </Link>
      </div>
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-10 md:grid-cols-2">
        <div className="relative">
          <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-warm-gradient opacity-15 blur-2xl" />
          <img src={item.image} alt={item.name} className="aspect-square w-full rounded-[2rem] object-cover shadow-card" />
        </div>
        <div className="flex flex-col">
          <div className="flex flex-wrap gap-1">
            {item.tags.map((t: string) => <span key={t} className="rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">{t}</span>)}
          </div>
          <h1 className="mt-3 font-display text-4xl font-bold md:text-5xl">{item.name}</h1>
          <div className="mt-2 flex items-center gap-3 text-sm">
            <span className="flex items-center gap-1 text-primary"><Star className="h-4 w-4 fill-primary" />{item.rating}</span>
            <span className="text-muted-foreground">by {restaurant?.name}</span>
          </div>
          <p className="mt-4 text-lg text-foreground/80">{item.description}</p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Ingredients</div>
              <ul className="mt-2 space-y-1 text-sm">
                {item.ingredients.map((i: string) => <li key={i}>· {i}</li>)}
              </ul>
            </div>
            <div className="rounded-2xl border border-border bg-card p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Nutrition</div>
              <ul className="mt-2 grid grid-cols-2 gap-2 text-sm">
                <li>Calories <b>{item.nutrition.calories}</b></li>
                <li>Protein <b>{item.nutrition.protein}g</b></li>
                <li>Carbs <b>{item.nutrition.carbs}g</b></li>
                <li>Fat <b>{item.nutrition.fat}g</b></li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <div className="flex items-center gap-2 rounded-full border border-border bg-card p-1">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="grid h-9 w-9 place-items-center rounded-full hover:bg-secondary"><Minus className="h-4 w-4" /></button>
              <span className="w-8 text-center font-bold">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="grid h-9 w-9 place-items-center rounded-full hover:bg-secondary"><Plus className="h-4 w-4" /></button>
            </div>
            <button onClick={() => { addToCart(item, qty); toast.success(`Added ${qty} × ${item.name} to cart`); }} className="flex-1 rounded-full bg-primary px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-glow transition hover:brightness-105">
              Add to cart · ₹{Math.round(((item.price * qty)) * 83)}
            </button>
            <button onClick={() => toggleWishlist(item.id)} className="grid h-12 w-12 place-items-center rounded-full border border-border bg-card hover:border-primary/40">
              <Heart className={`h-5 w-5 ${wished ? "fill-primary text-primary" : ""}`} />
            </button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
