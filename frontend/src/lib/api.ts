import type { Route, Fare, Vehicle, Testimonial, BlogPost, Inquiry, ApiResponse } from "@/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...init,
  });
  if (!res.ok) {
    throw new Error(`API error ${res.status}: ${path}`);
  }
  const json: ApiResponse<T> = await res.json();
  return json.data;
}

export async function getRoutes(): Promise<Route[]> {
  return apiFetch<Route[]>("/api/v1/routes");
}

export async function getRoute(slug: string): Promise<Route> {
  return apiFetch<Route>(`/api/v1/routes/${slug}`);
}

export async function getFares(routeSlug: string): Promise<Fare[]> {
  return apiFetch<Fare[]>(`/api/v1/fares/${routeSlug}`);
}

export async function getVehicles(): Promise<Vehicle[]> {
  return apiFetch<Vehicle[]>("/api/v1/fleet");
}

export async function getTestimonials(): Promise<Testimonial[]> {
  return apiFetch<Testimonial[]>("/api/v1/testimonials");
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  return apiFetch<BlogPost[]>("/api/v1/blog");
}

export async function getBlogPost(slug: string): Promise<BlogPost> {
  return apiFetch<BlogPost>(`/api/v1/blog/${slug}`);
}

export async function submitInquiry(data: Inquiry): Promise<void> {
  await apiFetch<void>("/api/v1/inquiries", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function buildWhatsAppUrl(
  number: string,
  message: string,
  utm?: { source?: string; medium?: string; campaign?: string }
): string {
  const params = new URLSearchParams({ text: message });
  if (utm?.source) params.set("utm_source", utm.source);
  if (utm?.medium) params.set("utm_medium", utm.medium);
  if (utm?.campaign) params.set("utm_campaign", utm.campaign);
  return `https://wa.me/${number}?${params.toString()}`;
}
