import { type FormEvent, useState } from "react";
import { ArrowUpRight, Award, MapPin, Sparkles, TrendingUp, Users } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import type { PublicSettings } from "@/shared/types";

interface HeroProps {
  settings: PublicSettings;
  previewImage?: string;
}

const stats = [
  { icon: Award, value: "15+", label: "Years serving the area" },
  { icon: TrendingUp, value: "2,500+", label: "Jobs completed" },
  { icon: Sparkles, value: "98%", label: "Customers satisfied with the results" },
  { icon: MapPin, value: "12", label: "Cities we serve" },
];

export function Hero({ settings, previewImage }: HeroProps) {
  const headline = settings["hero-headline"] || "Cleaning that shows, results that last.";
  const subheadline =
    settings["hero-subheadline"] ||
    "From front lawns to rooftops, JWS Cleaning Services brings your property back to life.";
  const [address, setAddress] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const target = document.querySelector("#contact");
    target?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="top" className="px-4 pb-4 pt-24 sm:px-6 sm:pb-6 sm:pt-28 lg:px-8 lg:pb-8">
      <div className="relative w-full overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-hero-navy via-hero-blue-deep to-hero-blue shadow-[0_30px_80px_-20px_rgba(5,11,44,0.55)] ring-1 ring-white/15 sm:rounded-[2.25rem]">
        <div
          className="pointer-events-none absolute -inset-y-1/4 left-1/3 w-1/3 rotate-12 bg-gradient-to-r from-transparent via-white/15 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-hero-blue/40 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative px-6 pb-16 pt-24 sm:px-10 sm:pb-24 sm:pt-28 lg:px-16 lg:pb-28 lg:pt-32">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white/90">
              <Sparkles className="h-3.5 w-3.5" />
              Free, no-obligation quotes
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-balance text-white sm:text-5xl lg:text-[3.4rem]">
              {headline}
            </h1>

            <p className="mt-5 max-w-lg text-base text-white/70 sm:text-lg">{subheadline}</p>

            <form
              onSubmit={handleSubmit}
              className="mt-8 flex w-full max-w-md flex-col gap-2 rounded-full bg-white/10 p-1.5 backdrop-blur-sm sm:flex-row sm:items-center"
            >
              <input
                type="text"
                value={address}
                onChange={(event) => setAddress(event.target.value)}
                placeholder="Enter your address..."
                className="w-full flex-1 rounded-full bg-transparent px-4 py-2.5 text-sm text-white placeholder:text-white/50 focus:outline-none"
              />
              <Button type="submit" className="w-full shrink-0 rounded-full bg-white text-hero-navy hover:bg-white/90 sm:w-auto">
                Get a Quote
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </form>
          </div>

          <div className="pointer-events-none absolute right-6 top-14 hidden w-48 rotate-2 rounded-2xl bg-white/95 p-3 shadow-xl backdrop-blur sm:right-10 lg:flex lg:items-center lg:gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-hero-blue/15 text-hero-blue">
              <Users className="h-4 w-4" />
            </span>
            <span className="text-xs font-medium text-slate-700">
              <span className="block text-sm font-semibold text-slate-900">2,500+ homes</span>
              cleaned &amp; counting
            </span>
          </div>

          {previewImage ? (
            <div className="pointer-events-none absolute bottom-10 right-10 hidden -rotate-3 overflow-hidden rounded-2xl border-4 border-white/90 shadow-2xl lg:block">
              <img src={previewImage} alt="Recent cleaning result" className="aspect-[9/16] w-28 object-cover" />
            </div>
          ) : null}

          <div className="pointer-events-none absolute bottom-8 right-48 hidden w-40 rotate-3 rounded-2xl bg-white/95 p-3 shadow-xl lg:block">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <Sparkles className="h-4 w-4" />
              </span>
              <p className="text-xs font-semibold text-slate-900">Free Estimates</p>
            </div>
            <p className="mt-1.5 text-[11px] leading-snug text-slate-500">No cost, no pressure — just an honest quote.</p>
          </div>
        </div>
      </div>

      <div className="grid w-full grid-cols-2 gap-6 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:gap-4 lg:px-8 lg:py-16">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="space-y-2">
              <Icon className="h-5 w-5 text-hero-blue" />
              <p className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
