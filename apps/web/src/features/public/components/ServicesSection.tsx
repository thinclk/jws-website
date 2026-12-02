import { getServiceIcon } from "@/shared/utils/serviceIcons";
import type { Service } from "@/shared/types";

interface ServicesSectionProps {
  services: Service[];
}

export function ServicesSection({ services }: ServicesSectionProps) {
  if (services.length === 0) return null;

  return (
    <section id="services" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">What we clean</h2>
        <p className="mt-3 text-muted-foreground">
          Full-service exterior cleaning for homes and businesses — pick a service or ask us for a custom package.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const Icon = getServiceIcon(service.icon);
          return (
            <div
              key={service.id}
              className="group rounded-2xl border bg-card p-6 transition-shadow hover:shadow-lg"
            >
              {service.image ? (
                <img
                  src={service.image}
                  alt={service.title}
                  className="mb-4 h-36 w-full rounded-xl object-cover"
                />
              ) : (
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-accent-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-6 w-6" />
                </div>
              )}
              <h3 className="text-lg font-semibold">{service.title}</h3>
              {service.description ? (
                <p className="mt-2 text-sm text-muted-foreground">{service.description}</p>
              ) : null}
              <a href="#contact" className="mt-4 inline-block text-sm font-medium text-primary hover:underline">
                Request a quote →
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
}
