import { Link } from "@tanstack/react-router";
import { ShoppingCart, User, Heart, MapPin, Phone, Mail } from "lucide-react";
import type { ReactNode } from "react";
import { useStore } from "@/lib/store";

export function Header() {
  const { cart, user } = useStore();
  const count = cart.reduce((a, c) => a + c.qty, 0);
  return (
    <header className="sticky top-0 z-40 border-b border-border/40 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground shadow-glow">
            <span className="text-lg">🍽️</span>
          </span>
          <span className="font-display text-2xl font-bold tracking-tight text-foreground">
            Fresh<span className="text-primary">Bite</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-medium text-foreground/80 md:flex">
          <Link to="/" activeOptions={{ exact: true }} activeProps={{ className: "text-primary" }} className="hover:text-primary transition">Home</Link>
          <Link to="/restaurants" activeProps={{ className: "text-primary" }} className="hover:text-primary transition">Restaurants</Link>
          <Link to="/about" activeProps={{ className: "text-primary" }} className="hover:text-primary transition">About</Link>
          <Link to="/contact" activeProps={{ className: "text-primary" }} className="hover:text-primary transition">Contact</Link>
        </nav>
        <div className="flex items-center gap-1">
          <Link to="/account" className="hidden rounded-full p-2 text-foreground/70 hover:bg-secondary hover:text-primary sm:inline-flex" aria-label="Wishlist">
            <Heart className="h-5 w-5" />
          </Link>
          <Link to={user ? "/account" : "/auth"} className="rounded-full p-2 text-foreground/70 hover:bg-secondary hover:text-primary" aria-label="Account">
            <User className="h-5 w-5" />
          </Link>
          <Link to="/cart" className="relative rounded-full p-2 text-foreground/70 hover:bg-secondary hover:text-primary" aria-label="Cart">
            <ShoppingCart className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid h-5 w-5 place-items-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border/50 bg-brand-dark text-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-4">
        <div>
          <div className="font-display text-2xl font-bold">Fresh<span className="text-primary">Bite</span></div>
          <p className="mt-3 text-sm text-cream/70">
            Cozy meals from your favourite local kitchens, delivered warm.
          </p>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary/90">Explore</h4>
          <ul className="space-y-2 text-sm text-cream/75">
            <li><Link to="/restaurants" className="hover:text-primary">Restaurants</Link></li>
            <li><Link to="/about" className="hover:text-primary">About us</Link></li>
            <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary/90">Account</h4>
          <ul className="space-y-2 text-sm text-cream/75">
            <li><Link to="/auth" className="hover:text-primary">Login / Register</Link></li>
            <li><Link to="/account" className="hover:text-primary">Order history</Link></li>
            <li><Link to="/cart" className="hover:text-primary">Cart</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary/90">Reach us</h4>
          <ul className="space-y-2 text-sm text-cream/75">
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" />112 Baker Street, NY</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" />+1 (555) 123-4567</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary" />hello@freshbite.co</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10 py-5 text-center text-xs text-cream/50">
        © {new Date().getFullYear()} FreshBite. Made with warmth.
      </div>
    </footer>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
