import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Bell, Heart, Menu, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
const navigation = [
  { to: "/", label: "Home" },
  { to: "/about", label: "Meet Nobita" },
  { to: "/friends", label: "The gang" },
  { to: "/magic", label: "A little magic" },
] as const;
export function WorldShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="world-shell">
      <header className="world-header">
        <div className="header-inner">
          <Link to="/" className="brand" aria-label="Nobita's World home">
            <span className="brand-mark">
              N
              <span className="brand-bell">
                <Bell size={11} />
              </span>
            </span>
            <span>
              Nobita<span className="brand-apostrophe">’s</span> World
              <span className="brand-dot">.</span>
            </span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={pathname === item.to ? "nav-link active" : "nav-link"}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Button variant="adventure" asChild className="header-adventure">
            <Link to="/magic">
              Let’s daydream <Sparkles size={16} />
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="mobile-menu"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
        {open && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={pathname === item.to ? "nav-link active" : "nav-link"}
              >
                {item.label}
                <ArrowUpRight size={16} />
              </Link>
            ))}
          </nav>
        )}
      </header>
      <main>{children}</main>
      <footer className="world-footer">
        <Link to="/" className="footer-brand">
          Nobita’s World<span className="brand-dot">.</span>
        </Link>
        <p>A little nostalgia. A lot of heart.</p>
        <span>
          Made with <Heart size={13} /> and a little imagination
        </span>
        <small>
          An unofficial fan tribute to Doraemon. Characters belong to their respective creators.
        </small>
      </footer>
    </div>
  );
}
