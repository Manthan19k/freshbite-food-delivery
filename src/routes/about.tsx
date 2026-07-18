import { createFileRoute } from "@tanstack/react-router";
import { Award, Heart, Leaf, Users } from "lucide-react";
import { Layout } from "@/components/Layout";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About — FreshBite" },
      { name: "description", content: "The story behind FreshBite: our team, our kitchens, and our mission to deliver warm meals." },
    ],
  }),
});

const team = [
  { name: "Ava Chen", role: "Founder & Head Chef" },
  { name: "Miguel Ortiz", role: "Head of Delivery" },
  { name: "Priya Kapoor", role: "Culinary Curator" },
  { name: "Sam Novak", role: "Community Lead" },
];

function AboutPage() {
  return (
    <Layout>
      <section className="mx-auto max-w-5xl px-6 pt-20 pb-10 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">Our story</span>
        <h1 className="mt-4 font-display text-5xl font-bold md:text-6xl">Cooking connects us.</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
          FreshBite started in a tiny apartment kitchen in 2021. Today we partner with 200+ neighbourhood restaurants to bring warm, honest food to your door — fast, fair, and full of soul.
        </p>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-6 md:grid-cols-4">
        {[
          { icon: Heart, label: "Meals delivered", value: "1.2M+" },
          { icon: Users, label: "Local kitchens", value: "200+" },
          { icon: Leaf, label: "Eco packaging", value: "100%" },
          { icon: Award, label: "Awards won", value: "12" },
        ].map(({ icon: Icon, label, value }) => (
          <div key={label} className="rounded-3xl border border-border bg-card p-6 text-center shadow-card">
            <Icon className="mx-auto h-6 w-6 text-primary" />
            <div className="mt-3 font-display text-3xl font-bold">{value}</div>
            <div className="text-sm text-muted-foreground">{label}</div>
          </div>
        ))}
      </section>

      <section className="mx-auto mt-20 max-w-6xl px-6">
        <h2 className="font-display text-3xl font-bold md:text-4xl">Meet the team</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m) => (
            <div key={m.name} className="rounded-3xl border border-border bg-card p-6 text-center shadow-card">
              <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-warm-gradient text-3xl font-bold text-primary-foreground">
                {m.name[0]}
              </div>
              <div className="mt-4 font-display text-lg font-bold">{m.name}</div>
              <div className="text-sm text-muted-foreground">{m.role}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-6xl px-6 pb-20">
        <div className="rounded-[2rem] bg-brand-dark p-10 text-cream md:p-14">
          <h2 className="font-display text-3xl font-bold md:text-4xl">Awards & recognition</h2>
          <ul className="mt-6 grid gap-4 text-cream/85 md:grid-cols-2">
            <li>🏆 Best Food App — City Times, 2024</li>
            <li>🌿 Sustainable Packaging Award, 2023</li>
            <li>⭐ 4.8 avg rating across 25k reviews</li>
            <li>🎖️ Featured in Bon Appétit, 2024</li>
          </ul>
        </div>
      </section>
    </Layout>
  );
}
