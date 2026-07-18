import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Layout } from "@/components/Layout";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/auth")({
  component: AuthPage,
  head: () => ({ meta: [{ title: "Sign in — FreshBite" }] }),
});

function AuthPage() {
  const { login, user } = useStore();
  const nav = useNavigate();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  if (user) {
    return (
      <Layout>
        <section className="mx-auto max-w-md px-6 py-24 text-center">
          <h1 className="font-display text-3xl font-bold">You're signed in</h1>
          <p className="mt-2 text-muted-foreground">Welcome back, {user.name}.</p>
          <Link to="/account" className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow-glow">Go to account</Link>
        </section>
      </Layout>
    );
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || (mode === "register" && !name)) return toast.error("Fill in all fields");
    login({ email, name: name || email.split("@")[0] });
    toast.success(mode === "login" ? "Welcome back!" : "Account created");
    nav({ to: "/account" });
  };

  return (
    <Layout>
      <section className="mx-auto max-w-md px-6 py-16">
        <div className="rounded-3xl border border-border bg-card p-8 shadow-card">
          <div className="flex gap-2 rounded-full bg-secondary p-1 text-sm font-bold">
            <button onClick={() => setMode("login")} className={`flex-1 rounded-full py-2 ${mode === "login" ? "bg-primary text-primary-foreground shadow-glow" : "text-secondary-foreground"}`}>Login</button>
            <button onClick={() => setMode("register")} className={`flex-1 rounded-full py-2 ${mode === "register" ? "bg-primary text-primary-foreground shadow-glow" : "text-secondary-foreground"}`}>Register</button>
          </div>
          <h1 className="mt-6 font-display text-3xl font-bold">
            {mode === "login" ? "Welcome back" : "Join FreshBite"}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {mode === "login" ? "Sign in to track orders and save favourites." : "Create an account to start ordering."}
          </p>
          <form onSubmit={submit} className="mt-6 space-y-3">
            {mode === "register" && (
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm" />
            )}
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email address" className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm" />
            <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password" className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm" />
            <button type="submit" className="w-full rounded-full bg-primary py-3 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-glow">
              {mode === "login" ? "Sign in" : "Create account"}
            </button>
          </form>
          <p className="mt-4 text-center text-xs text-muted-foreground">Authentication is simulated for this demo.</p>
        </div>
      </section>
    </Layout>
  );
}
