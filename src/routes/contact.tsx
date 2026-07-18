import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Layout } from "@/components/Layout";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact — FreshBite" },
      { name: "description", content: "Get in touch with FreshBite. Find our location, hours, and send us a message." },
    ],
  }),
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return toast.error("Fill in all fields");
    toast.success("Message sent! We'll reply within 24h.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <Layout>
      <section className="mx-auto max-w-5xl px-6 pt-20 text-center">
        <h1 className="font-display text-5xl font-bold md:text-6xl">Say hello</h1>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Questions, feedback, or a restaurant to recommend? We'd love to hear from you.
        </p>
      </section>

      <section className="mx-auto mt-12 grid max-w-6xl gap-8 px-6 pb-20 md:grid-cols-2">
        <div className="space-y-4">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
            <h3 className="font-display text-xl font-bold">Reach us</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-full bg-primary/15 text-primary"><MapPin className="h-4 w-4" /></span>112 Baker Street, New York, NY 10012</li>
              <li className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-full bg-primary/15 text-primary"><Phone className="h-4 w-4" /></span>+1 (555) 123-4567</li>
              <li className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-full bg-primary/15 text-primary"><Mail className="h-4 w-4" /></span>hello@freshbite.co</li>
              <li className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-full bg-primary/15 text-primary"><Clock className="h-4 w-4" /></span>Mon–Sun · 10:00 – 23:00</li>
            </ul>
          </div>
          <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-card">
            <iframe
              title="FreshBite location"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-74.006%2C40.71%2C-73.99%2C40.72&layer=mapnik"
              className="h-64 w-full"
              loading="lazy"
            />
          </div>
        </div>

        <form onSubmit={submit} className="rounded-3xl border border-border bg-card p-6 shadow-card">
          <h3 className="font-display text-xl font-bold">Send a message</h3>
          <div className="mt-4 space-y-3">
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm" />
            <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} type="email" placeholder="Email" className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm" />
            <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="How can we help?" rows={5} className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm" />
            <button className="w-full rounded-full bg-primary py-3 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-glow">Send message</button>
          </div>
        </form>
      </section>
    </Layout>
  );
}
