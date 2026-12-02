import type { AdminUser, Inquiry, InquiryStatus, Job, PublicSettings, Service, Setting } from "@/shared/types";

const tokenKey = "jws_auth_token";
const userKey = "jws_auth_user";

export interface LoginResponse {
  token: string;
  user: AdminUser;
}

export class AuthError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AuthError";
  }
}

type ApiRequestInit = RequestInit & {
  suppressAuthError?: boolean;
};

async function request<T>(path: string, options: ApiRequestInit = {}): Promise<T> {
  const token = getAuthToken();
  const { suppressAuthError, ...fetchOptions } = options;
  const response = await fetch(path, {
    ...fetchOptions,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...fetchOptions.headers,
    },
  });
  const json = await response.json().catch(() => ({}));

  if (response.status === 401) {
    if (!suppressAuthError) {
      window.dispatchEvent(new CustomEvent("jws:auth-error"));
    }
    throw new AuthError(json.message || "Authentication is required.");
  }

  if (!response.ok) {
    const errors = Array.isArray(json.data) ? ` ${json.data.join(" ")}` : "";
    throw new Error(`${json.message || "Request failed."}${errors}`);
  }

  return json.data as T;
}

export function getAuthToken() {
  return localStorage.getItem(tokenKey);
}

export function setAuthToken(token: string) {
  localStorage.setItem(tokenKey, token);
}

export function clearAuthToken() {
  localStorage.removeItem(tokenKey);
}

export function getStoredUser() {
  const value = localStorage.getItem(userKey);
  if (!value) return null;
  try {
    return JSON.parse(value) as AdminUser;
  } catch {
    return null;
  }
}

export function setStoredUser(user: AdminUser) {
  localStorage.setItem(userKey, JSON.stringify(user));
}

export function clearStoredUser() {
  localStorage.removeItem(userKey);
}

export async function login(username: string, password: string) {
  return request<LoginResponse>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });
}

export async function logout() {
  await request<Record<string, never>>("/api/auth/logout", { method: "POST", suppressAuthError: true }).catch(() => {});
}

/* Services */
export interface ServiceInput {
  title: string;
  slug?: string;
  description?: string | null;
  icon?: string;
  sortOrder?: number;
  isActive?: boolean;
  imageData?: string;
}

export async function getServices() {
  return request<Service[]>("/api/services");
}

export async function getAdminServices() {
  return request<Service[]>("/api/admin/services");
}

export async function createService(input: ServiceInput) {
  return request<Service>("/api/services", { method: "POST", body: JSON.stringify(input) });
}

export async function updateService(id: number, input: Partial<ServiceInput>) {
  return request<Service>(`/api/services/${id}`, { method: "PATCH", body: JSON.stringify(input) });
}

export async function deleteService(id: number) {
  return request<Record<string, never>>(`/api/services/${id}`, { method: "DELETE" });
}

/* Jobs */
export interface JobInput {
  title: string;
  serviceId?: number | null;
  location?: string | null;
  description?: string | null;
  isFeatured?: boolean;
  sortOrder?: number;
  beforeImageData?: string;
  afterImageData?: string;
}

export async function getJobs(params: { featured?: boolean } = {}) {
  const qs = params.featured ? "?featured=1" : "";
  return request<Job[]>(`/api/jobs${qs}`);
}

export async function createJob(input: JobInput) {
  return request<Job>("/api/jobs", { method: "POST", body: JSON.stringify(input) });
}

export async function updateJob(id: number, input: Partial<JobInput>) {
  return request<Job>(`/api/jobs/${id}`, { method: "PATCH", body: JSON.stringify(input) });
}

export async function deleteJob(id: number) {
  return request<Record<string, never>>(`/api/jobs/${id}`, { method: "DELETE" });
}

/* Inquiries */
export interface InquiryInput {
  name: string;
  phone: string;
  email?: string;
  serviceId?: number | null;
  message?: string;
}

export async function submitInquiry(input: InquiryInput) {
  return request<Inquiry>("/api/inquiries", { method: "POST", body: JSON.stringify(input) });
}

export async function getInquiries() {
  return request<Inquiry[]>("/api/inquiries");
}

export async function updateInquiryStatus(id: number, status: InquiryStatus) {
  return request<Inquiry>(`/api/inquiries/${id}`, { method: "PATCH", body: JSON.stringify({ status }) });
}

export async function deleteInquiry(id: number) {
  return request<Record<string, never>>(`/api/inquiries/${id}`, { method: "DELETE" });
}

/* Settings */
export async function getPublicSettings() {
  return request<PublicSettings>("/api/settings/public");
}

export async function getSettings() {
  return request<Setting[]>("/api/settings");
}

export async function saveSettings(settings: { name: string; value: string }[]) {
  return request<Setting[]>("/api/settings", { method: "POST", body: JSON.stringify({ settings }) });
}

export async function uploadLogo(file: File) {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Logo could not be read."));
    reader.readAsDataURL(file);
  });

  return request<{ location: string }>("/api/settings/logo", {
    method: "POST",
    body: JSON.stringify({ dataUrl }),
  });
}

export async function fileToDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("File could not be read."));
    reader.readAsDataURL(file);
  });
}

const jobImageTypes = new Set(["image/jpeg", "image/png", "image/webp"]);

export async function jobImageToWebpDataUrl(file: File, quality = 0.85) {
  if (!jobImageTypes.has(file.type)) {
    throw new Error("Job photos must be JPG, PNG, or WEBP images.");
  }

  const image = await createImageBitmap(file);
  const canvas = document.createElement("canvas");
  canvas.width = image.width;
  canvas.height = image.height;

  const context = canvas.getContext("2d");
  if (!context) {
    image.close();
    throw new Error("This browser could not process the image.");
  }

  context.drawImage(image, 0, 0);
  image.close();

  const webpBlob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob || blob.type !== "image/webp") {
          reject(new Error("This browser could not convert the image to WEBP."));
          return;
        }
        resolve(blob);
      },
      "image/webp",
      quality,
    );
  });

  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Converted image could not be read."));
    reader.readAsDataURL(webpBlob);
  });
}
