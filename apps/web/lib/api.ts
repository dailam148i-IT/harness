export type Product = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  type: string;
  priceCents: number;
  compareAtPriceCents?: number | null;
  currency: string;
  visibility: string;
  availability: string;
  policyStatus: string;
  fulfillmentMethod: string;
  categories: string[];
  tags: string[];
  image: string;
  version: string;
  releaseNotes: string;
  dependencyRequirements: string;
  supportTerms: string;
  included: string[];
  riskNote?: string | null;
  soldCount: number;
  rating: number;
};

export type AuthSession = {
  accessToken: string;
  user: {
    id: string;
    email: string;
    displayName?: string | null;
    role: "CUSTOMER" | "ADMIN";
  };
};

export type Order = {
  id: string;
  customerEmail: string;
  totalCents: number;
  currency: string;
  paymentState: string;
  fulfillmentState: string;
  createdAt: string;
  items: Array<{
    id: string;
    productTitle: string;
    productType: string;
    unitPriceCents: number;
    currency: string;
  }>;
  fulfillments: Array<{
    id: string;
    accessLabel: string;
    accessValue: string;
    state: string;
    expiresAt: string;
  }>;
};

export type AdminSummary = {
  orders: number;
  fulfillments: number;
  auditEvents: number;
  policyQueue: number;
  revenueCents: number;
  currency: string;
};

export type AuditEvent = {
  id: string;
  actor: string;
  action: string;
  targetType: string;
  targetId: string;
  message: string;
  createdAt: string;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:3001/api";

export function formatMoney(cents: number, currency = "VND") {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0
  }).format(cents);
}

export async function apiFetch<T>(path: string, init?: RequestInit & { token?: string }): Promise<T> {
  const headers = new Headers(init?.headers);
  headers.set("Content-Type", "application/json");
  if (init?.token) {
    headers.set("Authorization", `Bearer ${init.token}`);
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...init,
    headers,
    cache: init?.method ? "no-store" : "no-store"
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || `Request failed with ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export function discountPercent(product: Product) {
  if (!product.compareAtPriceCents || product.compareAtPriceCents <= product.priceCents) {
    return 0;
  }
  return Math.round(((product.compareAtPriceCents - product.priceCents) / product.compareAtPriceCents) * 100);
}
