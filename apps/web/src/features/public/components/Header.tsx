import { useState } from "react";
import { Menu, Sparkles, X } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { cn } from "@/shared/components/ui/utils";
import type { PublicSettings } from "@/shared/types";

interface HeaderProps {
  settings: PublicSettings;
}

const navLinks = [
  { href: "#top", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#gallery", label: "Gallery" },
  { href: "#testimonials", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

export function Header({ settings }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const companyName = settings["company-name"] || "JWS Cleaning Services";

  return (
    <div className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 sm:pt-6">
      <header className="mx-auto flex h-14 max-w-4xl items-center justify-between rounded-full border border-white/40 bg-white/60 pl-3 pr-1.5 shadow-[0_8px_30px_rgba(15,23,42,0.12)] backdrop-blur-xl supports-[backdrop-filter]:bg-white/50 sm:pl-4 sm:pr-2">
        <a href="#top" className="flex items-center">
          {settings["company-logo"] ? (
            <img src={settings["company-logo"]} alt={companyName} className="h-9 w-auto object-contain sm:h-10" />
          ) : (
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground sm:h-10 sm:w-10">
              <Sparkles className="h-4 w-4" />
            </span>
          )}
          <span className="sr-only">{companyName}</span>
        </a>

        <nav className="hidden items-center gap-1 rounded-full text-sm font-medium text-slate-600 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-2 transition-colors hover:bg-white/70 hover:text-slate-900"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild className="hidden rounded-full bg-slate-900 text-white hover:bg-slate-800 sm:inline-flex">
            <a href="#contact">Contact Us</a>
          </Button>
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-full text-slate-700 hover:bg-white/70 md:hidden"
            aria-label="Toggle menu"
            onClick={() => setIsMenuOpen((value) => !value)}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      <div
        className={cn(
          "mx-auto mt-2 max-w-4xl origin-top overflow-hidden rounded-2xl border border-white/40 bg-white/80 shadow-lg backdrop-blur-xl transition-all md:hidden",
          isMenuOpen ? "max-h-80 opacity-100" : "pointer-events-none max-h-0 opacity-0",
        )}
      >
        <nav className="flex flex-col gap-1 p-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <Button asChild className="mt-1 rounded-full bg-slate-900 text-white hover:bg-slate-800" onClick={() => setIsMenuOpen(false)}>
            <a href="#contact">Contact Us</a>
          </Button>
        </nav>
      </div>
    </div>
  );
}
