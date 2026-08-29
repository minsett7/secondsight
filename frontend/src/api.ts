import type { AppState } from "./types";

const USER_KEY = "secondsight-user";

export function getUserId() {
  return localStorage.getItem(USER_KEY) || "u_buyer";
}

export function setUserId(id: string) {
  localStorage.setItem(USER_KEY, id);
}

function apiBase() {
  return import.meta.env.VITE_API_URL || "";
}

async function req(path: string, init: RequestInit = {}): Promise<AppState> {
  const res = await fetch(`${apiBase()}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      "X-User-Id": getUserId(),
      ...(init.headers || {}),
    },
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.detail || data.error || "Request failed");
  }
  return data as AppState;
}

export const api = {
  state: () => req("/api/state"),
  reset: () => req("/api/reset", { method: "POST" }),
  createListing: (body: object) =>
    req("/api/listings", { method: "POST", body: JSON.stringify(body) }),
  sendMessage: (listingId: string, text: string) =>
    req(`/api/listings/${listingId}/messages`, {
      method: "POST",
      body: JSON.stringify({ text }),
    }),
  demoChat: (listingId: string) =>
    req(`/api/listings/${listingId}/demo-chat`, { method: "POST" }),
  request: (listingId: string) =>
    req(`/api/listings/${listingId}/request`, { method: "POST" }),
  approve: (dealId: string) => req(`/api/deals/${dealId}/approve`, { method: "POST" }),
  cancel: (dealId: string) => req(`/api/deals/${dealId}/cancel`, { method: "POST" }),
  confirm: (dealId: string, code: string) =>
    req(`/api/deals/${dealId}/confirm`, {
      method: "POST",
      body: JSON.stringify({ code }),
    }),
  rate: (listingId: string) =>
    req(`/api/listings/${listingId}/rate`, { method: "POST" }),
};
