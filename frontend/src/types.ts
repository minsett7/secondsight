export type Verdict = "trustworthy" | "caution" | "not_trustworthy";
export type DealStatus = "chat" | "requested" | "approved" | "completed" | "cancelled";

export type TrustFlag = {
  id: string;
  polarity: "negative" | "positive";
  severity: "high" | "medium" | "low";
  message: string;
};

export type PersonTrust = {
  score: number;
  verdict: Verdict;
  flags: TrustFlag[];
};

export type RateDealResponse = {
  seller: PersonTrust;
  buyer: PersonTrust;
  advice: string;
  adviceMy: string;
};

export type User = {
  id: string;
  name: string;
  nameMy: string;
  city: string;
  bio: string;
  memberSince: string;
  completedDeals: number;
  failedDeals: number;
  avgRating: number;
  cancellations: number;
  noShows: number;
  ghosts: number;
  itemNotAsDescribed: number;
  openRequests: number;
};

export type Listing = {
  id: string;
  sellerId: string;
  title: string;
  titleMy: string;
  category: string;
  priceKyat: number;
  city: string;
  condition: string;
  description: string;
  sold: boolean;
  createdAt: string;
};

export type ChatMessage = {
  id: string;
  listingId: string;
  from: string;
  text: string;
  at: string;
};

export type Deal = {
  id: string;
  listingId: string;
  buyerId: string;
  sellerId: string;
  status: DealStatus;
  meetupCode: string | null;
  meetupPlace: string | null;
  createdAt: string;
};

export type AppState = {
  currentUserId: string;
  users: User[];
  listings: Listing[];
  messages: ChatMessage[];
  deals: Deal[];
  ratings: Record<string, RateDealResponse>;
  rateMeta?: { source: string; fallback: boolean };
};

export function kyat(n: number) {
  return `${n.toLocaleString("en-US")} Ks`;
}

export function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.max(1, Math.round(diff / 60000));
  if (m < 60) return `${m}m ago`;
  const h = Math.round(m / 60);
  if (h < 48) return `${h}h ago`;
  return new Date(iso).toLocaleDateString();
}

export const CATEGORY_LABEL: Record<string, string> = {
  phone: "Phone",
  bike: "Bike",
  appliance: "Appliance",
  other: "Other",
};

export function getUser(state: AppState, userId: string) {
  return state.users.find((u) => u.id === userId);
}

export function threadForListing(state: AppState, listingId: string) {
  return state.messages
    .filter((m) => m.listingId === listingId)
    .sort((a, b) => a.at.localeCompare(b.at));
}

export function dealForListing(state: AppState, listingId: string) {
  return [...state.deals]
    .reverse()
    .find(
      (d) =>
        d.listingId === listingId &&
        d.status !== "cancelled" &&
        (d.buyerId === state.currentUserId || d.sellerId === state.currentUserId),
    );
}
