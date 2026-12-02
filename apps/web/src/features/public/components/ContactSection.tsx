import { type FormEvent, useState } from "react";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { Textarea } from "@/shared/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/components/ui/select";
import { submitInquiry } from "@/shared/services/api";
import type { PublicSettings, Service } from "@/shared/types";

interface ContactSectionProps {
  settings: PublicSettings;
  services: Service[];
}

const emptyForm = { name: "", phone: "", email: "", serviceId: "", message: "" };

export function ContactSection({ settings, services }: ContactSectionProps) {
  const [form, setForm] = useState(emptyForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus("idle");
    try {
      await submitInquiry({
        name: form.name,
        phone: form.phone,
        email: form.email || undefined,
        serviceId: form.serviceId ? Number(form.serviceId) : null,
        message: form.message || undefined,
      });
      setStatus("success");
      setForm(emptyForm);
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactDetails = [
    settings["company-phone"] ? { icon: Phone, label: settings["company-phone"], href: `tel:${settings["company-phone"]}` } : null,
    settings["company-email"] ? { icon: Mail, label: settings["company-email"], href: `mailto:${settings["company-email"]}` } : null,
    settings["company-address"] ? { icon: MapPin, label: settings["company-address"], href: undefined } : null,
    settings["business-hours"] ? { icon: Clock, label: settings["business-hours"], href: undefined } : null,
  ].filter(Boolean) as { icon: typeof Phone; label: string; href?: string }[];

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Get your free quote</h2>
          <p className="mt-3 text-muted-foreground">
            Tell us a bit about your property and what you'd like cleaned. We'll get back to you within one business day.
          </p>

          <div className="mt-8 space-y-4">
            {contactDetails.map((detail, index) => {
              const Icon = detail.icon;
              const content = (
                <span className="flex items-center gap-3 text-sm">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                    <Icon className="h-4 w-4" />
                  </span>
                  {detail.label}
                </span>
              );
              return (
                <div key={index}>
                  {detail.href ? (
                    <a href={detail.href} className="hover:text-primary">
                      {content}
                    </a>
                  ) : (
                    content
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border bg-card p-6 sm:p-8">
          {status === "success" ? (
            <div className="flex min-h-[280px] flex-col items-center justify-center gap-3 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-success text-success-foreground">✓</div>
              <h3 className="text-lg font-semibold">Thanks! We'll be in touch shortly.</h3>
              <p className="text-sm text-muted-foreground">We usually respond within one business day.</p>
              <Button variant="outline" onClick={() => setStatus("idle")}>
                Send another request
              </Button>
            </div>
          ) : (
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="contact-name">Name</Label>
                  <Input
                    id="contact-name"
                    required
                    value={form.name}
                    onChange={(event) => setForm((f) => ({ ...f, name: event.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-phone">Phone</Label>
                  <Input
                    id="contact-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(event) => setForm((f) => ({ ...f, phone: event.target.value }))}
                  />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="contact-email">Email (optional)</Label>
                  <Input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(event) => setForm((f) => ({ ...f, email: event.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-service">Service</Label>
                  <Select
                    value={form.serviceId || "none"}
                    onValueChange={(value) => setForm((f) => ({ ...f, serviceId: value === "none" ? "" : value }))}
                  >
                    <SelectTrigger id="contact-service">
                      <SelectValue placeholder="Not sure yet" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">Not sure yet</SelectItem>
                      {services.map((service) => (
                        <SelectItem key={service.id} value={String(service.id)}>
                          {service.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-message">Message (optional)</Label>
                <Textarea
                  id="contact-message"
                  rows={4}
                  placeholder="Tell us about your property and what you'd like cleaned..."
                  value={form.message}
                  onChange={(event) => setForm((f) => ({ ...f, message: event.target.value }))}
                />
              </div>

              {status === "error" ? (
                <p className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                  {errorMessage}
                </p>
              ) : null}

              <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : "Request my free quote"}
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
