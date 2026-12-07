import { useEffect, useState } from "react";
import { Header } from "../../components/Header";
import { Hero } from "../../components/Hero";
import { ServicesSection } from "../../components/ServicesSection";
import { GallerySection } from "../../components/GallerySection";
import { TestimonialsSection } from "../../components/TestimonialsSection";
import { ContactSection } from "../../components/ContactSection";
import { Footer } from "../../components/Footer";
import { getJobs, getPublicSettings, getServices } from "@/shared/services/api";
import type { Job, PublicSettings, Service } from "@/shared/types";

const fallbackSettings: PublicSettings = {
  "company-name": "JWS Cleaning Services",
  "company-phone": "",
  "company-email": "",
  "company-address": "",
  "company-logo": "/logo.png",
  "hero-headline": "Cleaning that shows, results that last.",
  "hero-subheadline": "From front lawns to rooftops, JWS Cleaning Services brings your property back to life.",
  "business-hours": "",
};

export function Home() {
  const [settings, setSettings] = useState<PublicSettings>(fallbackSettings);
  const [services, setServices] = useState<Service[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);

  useEffect(() => {
    getPublicSettings().then(setSettings).catch(() => {});
    getServices().then(setServices).catch(() => {});
    getJobs().then(setJobs).catch(() => {});
  }, []);

  useEffect(() => {
    if (settings["company-name"]) {
      document.title = `${settings["company-name"]} — Professional Exterior Cleaning`;
    }
  }, [settings]);

  const orderedJobs = [...jobs].sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
  const previewImage = orderedJobs[0]?.afterImage;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header settings={settings} />
      <main>
        <Hero settings={settings} previewImage={previewImage} />
        <ServicesSection services={services} />
        <GallerySection jobs={orderedJobs} />
        <TestimonialsSection />
        <ContactSection settings={settings} services={services} />
      </main>
      <Footer settings={settings} services={services} />
    </div>
  );
}
