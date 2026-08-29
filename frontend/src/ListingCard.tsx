import { Link } from "react-router-dom";
import type { Listing, User } from "./types";
import { CATEGORY_LABEL, kyat } from "./types";

const MARK: Record<string, string> = {
  phone: "▣",
  bike: "△",
  appliance: "◇",
  other: "○",
};

export function ListingCard({ listing, seller }: { listing: Listing; seller: User | undefined }) {
  return (
    <Link
      to={`/listing/${listing.id}`}
      className="group flex flex-col rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="mb-3 flex h-28 items-end justify-between rounded-xl bg-[var(--paper-2)] px-4 py-3">
        <span className="text-3xl text-[var(--teal)]">{MARK[listing.category] || "○"}</span>
        <span className="text-xs uppercase tracking-widest text-[var(--ink-soft)]">
          {CATEGORY_LABEL[listing.category] || listing.category}
        </span>
      </div>
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-lg leading-tight" style={{ fontFamily: "var(--font-display)" }}>
          {listing.title}
        </h3>
        {listing.sold ? (
          <span className="rounded-full bg-[var(--paper-2)] px-2 py-0.5 text-[10px] uppercase tracking-wide">
            Sold
          </span>
        ) : null}
      </div>
      <p className="mt-1 text-sm font-semibold text-[var(--teal)]">{kyat(listing.priceKyat)}</p>
      <p className="mt-2 line-clamp-2 text-sm text-[var(--ink-soft)]">{listing.description}</p>
      <p className="mt-3 text-xs text-[var(--ink-soft)]">
        {seller?.name ?? "Seller"} · {listing.city} · {listing.condition}
      </p>
    </Link>
  );
}
