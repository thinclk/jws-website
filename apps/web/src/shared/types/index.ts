export interface AdminUser {
  id: number;
  username: string;
  name: string;
  email: string;
  status: "Active" | "Inactive";
  lastLogin: string | null;
}

export interface Service {
  id: number;
  slug: string;
  title: string;
  description: string | null;
  icon: string;
  image: string | null;
  sortOrder: number;
  isActive: boolean;
  createdAt?: string;
}

export interface Job {
  id: number;
  title: string;
  serviceId: number | null;
  serviceTitle: string | null;
  location: string | null;
  description: string | null;
  beforeImage: string;
  afterImage: string;
  isFeatured: boolean;
  sortOrder: number;
  createdAt?: string;
}

export type InquiryStatus = "New" | "Contacted" | "Closed";

export interface Inquiry {
  id: number;
  name: string;
  phone: string;
  email: string | null;
  serviceId: number | null;
  serviceTitle: string | null;
  message: string | null;
  status: InquiryStatus;
  createdAt: string;
}

export interface PublicSettings {
  "company-name": string;
  "company-phone": string;
  "company-email": string;
  "company-address": string;
  "company-logo": string;
  "hero-headline": string;
  "hero-subheadline": string;
  "business-hours": string;
}

export interface Setting {
  id: number;
  name: string;
  value: string;
}
