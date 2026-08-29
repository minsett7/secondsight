import { Link } from "react-router-dom";
import type { Listing, PersonTrust, User } from "./types";
import { kyat } from "./types";

const MARK: Record<string, string> = {
  phone: "▣",
  bike: "△",
  appliance: "◇",
  other: "○",
};

function TrustMeta({
  seller,
  trust,
}: {
  seller?: User;
  trust?: PersonTrust;
}) {
  if (trust) {
    const tone =
      trust.verdict === "trustworthy"
        ? ""
        : trust.verdict === "caution"
          ? "warn"
          : "risk";
    return (
      <span className={`trust-mini ${tone}`}>
        {trust.verdict === "trustworthy" ? "✓ " : ""}
        {trust.score}/100
      </span>
    );
  }
  if (!seller) return null;
  const risk =
    seller.failedDeals + seller.cancellations + seller.noShows + seller.itemNotAsDescribed;
  if (seller.completedDeals > 0 && risk === 0) {
    return <span className="trust-mini">✓ {seller.completedDeals} sold</span>;
  }
  return (
    <span className="trust-mini muted">
      {seller.avgRating.toFixed(1)}★ · {seller.completedDeals} sold
    </span>
  );
}

export function ListingCard({
  listing,
  seller,
  trust,
}: {
  listing: Listing;
  seller: User | undefined;
  trust?: PersonTrust;
}) {
  return (
    <Link to={`/listing/${listing.id}`} className="product-card">
      <div className="product-media">
        <span className="product-media-mark">{MARK[listing.category] || "○"}</span>
        <span className="badge badge-condition">{listing.condition}</span>
        {listing.sold ? (
          <span className="badge badge-neutral" style={{ left: "auto", right: 8 }}>
            Sold
          </span>
        ) : null}
      </div>
      <div className="product-body">
        <h3 className="product-title">{listing.title}</h3>
        <p className="product-price">{kyat(listing.priceKyat)}</p>
        <div className="product-meta-row">
          <span className="meta">{seller?.name ?? "Seller"}</span>
          <TrustMeta seller={seller} trust={trust} />
        </div>
        <p className="meta">{listing.city}</p>
      </div>
    </Link>
  );
}
