import { Link, NavLink } from "react-router-dom";
import { ArrowLeft, Cookie } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ReactNode } from "react";

export default function InformationLayout({ children }: { children: ReactNode }) {
  return (
    <div className="information-page min-h-screen bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5">
          <Link to="/" className="text-xl font-bold tracking-normal">Copyblox<span className="text-primary">.</span></Link>
          <nav aria-label="Information pages" className="flex items-center gap-2">
            {[["/contact", "Contact"], ["/cookie-policy", "Cookie policy"]].map(([to, label]) => (
              <NavLink key={to} to={to} className={({ isActive }) => `rounded-md px-3 py-2 text-sm font-medium transition-colors ${isActive ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground"}`}>{label}</NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-10 sm:py-16">
        <Button asChild variant="ghost" className="mb-10 -ml-3 text-muted-foreground"><Link to="/"><ArrowLeft /> Back to home</Link></Button>
        {children}
      </main>
      <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-border px-6 py-6 text-sm text-muted-foreground">
        <span>Copyblox</span>
        <Link to="/cookie-policy" className="flex items-center gap-2 hover:text-foreground"><Cookie className="h-4 w-4" /> Cookie policy</Link>
      </footer>
    </div>
  );
}