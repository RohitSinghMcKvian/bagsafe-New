import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, User } from "lucide-react";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/pricing", label: "Pricing" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { user, isVendor, isAdmin } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const accountHref = isAdmin ? "/admin" : isVendor ? "/vendor" : "/account";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-background/85 backdrop-blur-xl border-b border-border/60"
          : "bg-transparent"
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between md:h-20">
        <Logo variant={scrolled ? "dark" : "light"} />

        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                scrolled
                  ? "text-foreground/80 hover:bg-accent hover:text-foreground"
                  : "text-ink-foreground/85 hover:bg-white/10 hover:text-ink-foreground"
              }`}
              activeOptions={{ exact: true }}
              activeProps={{
                className: scrolled
                  ? "rounded-full px-4 py-2 text-sm font-semibold text-primary bg-accent"
                  : "rounded-full px-4 py-2 text-sm font-semibold text-amber bg-white/10",
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {user ? (
            <Button
              asChild
              variant="ghost"
              className={`rounded-full ${scrolled ? "" : "text-ink-foreground hover:bg-white/10 hover:text-ink-foreground"}`}
            >
              <Link to={accountHref}>
                <User className="mr-1 h-4 w-4" />
                {isAdmin ? "Admin" : isVendor ? "Vendor" : "Account"}
              </Link>
            </Button>
          ) : (
            <Button
              asChild
              variant="ghost"
              className={`rounded-full ${scrolled ? "" : "text-ink-foreground hover:bg-white/10 hover:text-ink-foreground"}`}
            >
              <Link to="/auth" search={{ mode: "login" }}>Login</Link>
            </Button>
          )}
          <Button
            asChild
            className="rounded-full bg-amber text-amber-foreground hover:bg-amber/90"
          >
            <Link to="/book">Book Pickup</Link>
          </Button>
        </div>

        <button
          type="button"
          className={`grid h-10 w-10 place-items-center rounded-full md:hidden ${
            scrolled ? "text-foreground" : "text-ink-foreground"
          }`}
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 top-16 z-30 md:hidden animate-fade">
          <div className="absolute inset-0 bg-background backdrop-blur-lg" onClick={() => setOpen(false)} />
          <div className="relative flex flex-col gap-1 overflow-y-auto px-6 pb-10 pt-6">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-5 py-4 text-lg font-medium text-foreground/80 transition-colors hover:bg-accent hover:text-foreground active:scale-[0.98]"
                activeProps={{
                  className:
                    "rounded-2xl px-5 py-4 text-lg font-semibold text-primary bg-accent transition-colors active:scale-[0.98]",
                }}
              >
                {item.label}
              </Link>
            ))}
            <hr className="my-4 border-border" />
            {user ? (
              <Link
                to={accountHref}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-2xl px-5 py-4 text-lg font-medium text-foreground/80 transition-colors hover:bg-accent hover:text-foreground active:scale-[0.98]"
              >
                <User className="h-5 w-5" />
                {isAdmin ? "Admin dashboard" : isVendor ? "Vendor dashboard" : "My account"}
              </Link>
            ) : (
              <Link
                to="/auth"
                search={{ mode: "login" }}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-2xl px-5 py-4 text-lg font-medium text-foreground/80 transition-colors hover:bg-accent hover:text-foreground active:scale-[0.98]"
              >
                <User className="h-5 w-5" />
                Login / Sign up
              </Link>
            )}
            <Button
              asChild
              className="mt-4 rounded-full bg-amber text-amber-foreground hover:bg-amber/90"
            >
              <Link to="/book" onClick={() => setOpen(false)}>
                Book Pickup
              </Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
