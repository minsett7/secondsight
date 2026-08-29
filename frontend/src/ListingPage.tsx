import { Link, useParams } from "react-router-dom";
import { useStore } from "./store";
import { kyat } from "./types";

export function ListingPage() {
  const { id } = useParams<{ id: string }>();
  const { state } = useStore();
  const listing = state.listings.find((l) => l.id === id);
  const seller = listing ? state.users.find((u) => u.id === listing.sellerId) : undefined;
  const mine = listing?.sellerId === state.currentUserId;

  if (!listing) return <p>Listing not found.</p>;

  return (
    <div className="mx-auto grid max-w-3xl gap-6 md:grid-cols-[1.2fr_0.8fr]">
      <article className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6">
        <p className="text-xs uppercase tracking-widest text-[var(--ink-soft)]">
          {listing.category} · {listing.city}
        </p>
        <h1 className="mt-1 text-3xl" style={{ fontFamily: "var(--font-display)" }}>
          {listing.title}
        </h1>
        <p className="text-[var(--ink-soft)]">{listing.titleMy}</p>
        <p className="mt-3 text-2xl font-semibold text-[var(--teal)]">{kyat(listing.priceKyat)}</p>
        <p className="mt-4 text-sm leading-relaxed">{listing.description}</p>
        <p className="mt-3 text-sm text-[var(--ink-soft)]">Condition: {listing.condition}</p>
        {listing.sold ? (
          <p className="mt-4 text-sm font-medium">This item already completed a meetup handshake.</p>
        ) : (
          <Link
            to={`/listing/${listing.id}/chat`}
            className="mt-6 inline-block rounded-full bg-[var(--teal)] px-5 py-2 text-sm text-[#f4efe6]"
          >
            {mine ? "Open seller inbox" : "Chat with seller"}
          </Link>
        )}
      </article>
      <aside className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5">
        <p className="text-xs uppercase tracking-widest text-[var(--ink-soft)]">Seller</p>
        <h2 className="text-xl" style={{ fontFamily: "var(--font-display)" }}>
          {seller?.name}
        </h2>
        <p className="text-sm text-[var(--ink-soft)]">
          {seller?.city} · member since {seller?.memberSince}
        </p>
        <dl className="mt-4 space-y-1 text-sm">
          <Row k="Completed meetups" v={String(seller?.completedDeals ?? 0)} />
          <Row k="Failed deals" v={String(seller?.failedDeals ?? 0)} />
          <Row k="Rating" v={`${seller?.avgRating.toFixed(1) ?? "—"}★`} />
          <Row k="Item not as described" v={String(seller?.itemNotAsDescribed ?? 0)} />
        </dl>
        <p className="mt-4 text-xs text-[var(--ink-soft)]">{seller?.bio}</p>
      </aside>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="text-[var(--ink-soft)]">{k}</dt>
      <dd>{v}</dd>
    </div>
  );
}
