import type { StorefrontState } from "../domain/types";

const STORAGE_KEY = "launchcart-mvp-state";

export const initialStorefrontState: StorefrontState = {
  orders: [],
  fulfillments: [],
  auditEvents: [],
  supportNotes: []
};

export function readStorefrontState(): StorefrontState {
  if (typeof window === "undefined") {
    return initialStorefrontState;
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return initialStorefrontState;
  }

  try {
    const parsed = JSON.parse(raw) as StorefrontState;
    return {
      orders: parsed.orders ?? [],
      fulfillments: parsed.fulfillments ?? [],
      auditEvents: parsed.auditEvents ?? [],
      supportNotes: parsed.supportNotes ?? []
    };
  } catch {
    return initialStorefrontState;
  }
}

export function writeStorefrontState(state: StorefrontState): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function clearStorefrontState(): void {
  window.localStorage.removeItem(STORAGE_KEY);
}
