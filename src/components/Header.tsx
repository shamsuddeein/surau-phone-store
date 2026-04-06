import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, Smartphone, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { SITE } from "@/lib/site";

const NAV_LINKS = [
  { to: "/", label: "Store" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-foreground focus:shadow-lg"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-5">
        <div className="surface-glass mx-auto flex h-16 max-w-6xl items-center justify-between rounded-full border border-white/70 px-4 shadow-[0_18px_60px_rgba(15,23,42,0.08)] sm:px-6">
          <Link to="/" className="flex items-center gap-3 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Smartphone className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground">{SITE.shortName}</p>
              <p className="truncate text-sm font-semibold tracking-[-0.02em] text-foreground sm:text-base">{SITE.brandName}</p>
            </div>
          </Link>

          <nav className="hidden items-center rounded-full bg-white/72 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] sm:flex">
            {NAV_LINKS.map(({ to, label }) => {
              const active = to === "/" ? pathname === "/" || pathname.startsWith("/phone/") : pathname === to;
              return (
                <Link
                  key={to}
                  to={to}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-medium transition-[background-color,color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                    active
                      ? "bg-white text-foreground shadow-[0_10px_24px_rgba(15,23,42,0.08)]"
                      : "text-muted-foreground hover:bg-white/80 hover:text-foreground",
                  )}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-controls="mobile-navigation"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/72 text-muted-foreground shadow-[0_10px_24px_rgba(15,23,42,0.06)] transition-[background-color,color] duration-200 hover:bg-white hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:hidden"
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>

        {open && (
          <nav
            id="mobile-navigation"
            className="surface-glass mx-auto mt-3 max-w-6xl rounded-[28px] border border-white/70 px-3 py-3 shadow-[0_24px_70px_rgba(15,23,42,0.1)] sm:hidden"
          >
            <div className="space-y-1">
              {NAV_LINKS.map(({ to, label }) => {
                const active = to === "/" ? pathname === "/" || pathname.startsWith("/phone/") : pathname === to;
                return (
                  <Link
                    key={to}
                    to={to}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "block rounded-2xl px-4 py-3 text-sm font-medium transition-[background-color,color] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                      active ? "bg-white text-foreground shadow-sm" : "text-muted-foreground hover:bg-white/80 hover:text-foreground",
                    )}
                  >
                    {label}
                  </Link>
                );
              })}
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
