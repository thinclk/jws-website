import { Link } from "react-router";
import { Sparkles } from "lucide-react";
import type { PublicSettings, Service } from "@/shared/types";

interface FooterProps {
  settings: PublicSettings;
  services: Service[];
}

export function Footer({ settings, services }: FooterProps) {
  const companyName = settings["company-name"] || "JWS Cleaning Services";
  const year = new Date().getFullYear();

  return (
    <footer className="border-t bg-card">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              {settings["company-logo"] ? (
                <img src={settings["company-logo"]} alt={companyName} className="h-8 w-8 rounded-lg object-contain" />
              ) : (
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Sparkles className="h-4 w-4" />
                </span>
              )}
              <span className="font-semibold">{companyName}</span>
            </div>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              {settings["company-address"] || "Professional exterior cleaning for homes and businesses."}
            </p>
          </div>

          {services.length > 0 ? (
            <div>
              <p className="text-sm font-semibold">Services</p>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                {services.slice(0, 6).map((service) => (
                  <li key={service.id}>
                    <a href="#services" className="hover:text-foreground">
                      {service.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div>
            <p className="text-sm font-semibold">Contact</p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {settings["company-phone"] ? (
                <li>
                  <a href={`tel:${settings["company-phone"]}`} className="hover:text-foreground">
                    {settings["company-phone"]}
                  </a>
                </li>
              ) : null}
              {settings["company-email"] ? (
                <li>
                  <a href={`mailto:${settings["company-email"]}`} className="hover:text-foreground">
                    {settings["company-email"]}
                  </a>
                </li>
              ) : null}
              {settings["business-hours"] ? <li>{settings["business-hours"]}</li> : null}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>
            &copy; {year} {companyName}. All rights reserved.
          </p>
          <Link to="/admin/login" className="hover:text-foreground hover:underline">
            Admin login
          </Link>
        </div>
      </div>
    </footer>
  );
}
