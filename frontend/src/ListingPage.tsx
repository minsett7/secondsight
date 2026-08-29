import { Link, useParams } from "react-router-dom";
import { useStore } from "./store";
import { CATEGORY_LABEL, kyat } from "./types";

const MARK: Record<string, string> = {
  phone: "▣",
  bike: "△",
  appliance: "◇",
  other: "○",
};

export function ListingPage() {
  const { id } = useParams<{ id: string }>();
  const { state } = useStore();
  const listing = state.listings.find((l) => l.id === id);
  const seller = listing ? state.users.find((u) => u.id === listing.sellerId) : undefined;
  const mine = listing?.sellerId === state.currentUserId;
  const rating = listing ? state.ratings[listing.id] : undefined;
  const sellerTrust = rating?.seller;

  if (!listing) return <p className="meta">Listing not found.</p>;

  const riskNotes =
    (seller?.failedDeals ?? 0) +
    (seller?.cancellations ?? 0) +
    (seller?.noShows ?? 0) +
    (seller?.itemNotAsDescribed ?? 0);

  const verdictLabel =
    sellerTrust?.verdict === "trustworthy"
      ? "Established"
      : sellerTrust?.verdict === "caution"
        ? "Caution"
        : sellerTrust?.verdict === "not_trustworthy"
          ? "High risk"
          : null;

  return (
    <div className="listing-layout">
      <div className="min-w-0">
        <div className="listing-gallery" aria-hidden>
          {MARK[listing.category] || "○"}
        </div>

        <div className="detail-section">
          <h2 className="section-title" style={{ fontSize: 16 }}>
            Description
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed">{listing.description}</p>
          {listing.titleMy ? <p className="my-text meta mt-3">{listing.titleMy}</p> : null}
        </div>

        <div className="detail-section">
          <h2 className="section-title" style={{ fontSize: 16 }}>
            Seller reputation
          </h2>
          <p className="meta mt-1 mb-3">{seller?.name}</p>
          <div className="stat-inline">
            <span>
              <strong>{seller?.completedDeals ?? 0}</strong> completed
            </span>
            <span>
              <strong>{seller?.cancellations ?? 0}</strong> cancels
            </span>
            <span>
              <strong>{seller?.noShows ?? 0}</strong> no-shows
            </span>
            <span>
              <strong>{seller?.avgRating.toFixed(1) ?? "—"}★</strong> rating
            </span>
            <span>
              <strong>{seller?.itemNotAsDescribed ?? 0}</strong> not as described
            </span>
            <span>
              <strong>{seller?.failedDeals ?? 0}</strong> failed
            </span>
          </div>

          {sellerTrust?.flags?.length ? (
            <div className="mt-4">
              {sellerTrust.flags.slice(0, 5).map((f) => (
                <div
                  key={f.id}
                  className={`trust-row ${
                    f.polarity === "positive"
                      ? "good"
                      : f.severity === "high"
                        ? "risk"
                        : "warn"
                  }`}
                >
                  <span className="mark">{f.polarity === "positive" ? "✓" : "⚠"}</span>
                  <span>{f.message}</span>
                </div>
              ))}
            </div>
          ) : null}

          {seller?.bio ? <p className="meta mt-4">{seller.bio}</p> : null}
        </div>
      </div>

      <aside className="listing-buy">
        <span className="badge badge-condition">{listing.condition}</span>
        {listing.sold ? <span className="badge badge-neutral ml-2">Sold</span> : null}
        <p className="meta mt-3">
          {CATEGORY_LABEL[listing.category] || listing.category} · {listing.city}
        </p>
        <h1 className="page-title mt-1" style={{ fontSize: 24 }}>
          {listing.title}
        </h1>
        <p className="price-lg mt-3">{kyat(listing.priceKyat)}</p>

        <div className="seller-compact">
          <p className="font-semibold text-[15px]">{seller?.name ?? "Unknown seller"}</p>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            {riskNotes === 0 && (seller?.completedDeals ?? 0) > 0 ? (
              <span className="trust-mini">✓ Established</span>
            ) : null}
            {sellerTrust ? (
              <span
                className={`trust-mini ${
                  sellerTrust.verdict === "caution"
                    ? "warn"
                    : sellerTrust.verdict === "not_trustworthy"
                      ? "risk"
                      : ""
                }`}
              >
                Trust {sellerTrust.score}/100
                {verdictLabel ? ` · ${verdictLabel}` : ""}
              </span>
            ) : (
              <span className="meta">
                {seller?.completedDeals ?? 0} completed sales
              </span>
            )}
          </div>
          <p className="meta mt-1">
            {seller?.city}
            {seller?.memberSince ? ` · member since ${seller.memberSince}` : ""}
          </p>
        </div>

        {listing.sold ? (
          <p className="alert-banner alert-info mt-5">This item already sold.</p>
        ) : (
          <div className="mt-5 flex flex-col gap-2">
            <Link to={`/listing/${listing.id}/chat`} className="btn btn-primary btn-block">
              {mine ? "Open inbox" : "Request to buy"}
            </Link>
            {!mine ? (
              <Link to={`/listing/${listing.id}/chat`} className="btn btn-secondary btn-block">
                Chat with seller
              </Link>
            ) : null}
          </div>
        )}

        {rating?.advice ? (
          <div className="safety-note mt-5">
            <h3>Safety note</h3>
            <p>{rating.advice}</p>
          </div>
        ) : riskNotes > 0 ? (
          <div className="safety-note mt-5">
            <h3>Safety note</h3>
            <p>
              This seller has {riskNotes} risk-related marks in their history. Review carefully
              before requesting.
            </p>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
