import { TrustChip } from "./RiskAlert";
import type { PersonTrust, RateDealResponse, User } from "./types";

function PersonBlock({
  title,
  user,
  trust,
}: {
  title: string;
  user?: User;
  trust?: PersonTrust;
}) {
  const positives = trust?.flags?.filter((f) => f.polarity === "positive") ?? [];
  const warnings = trust?.flags?.filter((f) => f.polarity === "negative") ?? [];

  const status =
    trust?.verdict === "trustworthy"
      ? "Established"
      : trust?.verdict === "caution"
        ? "Caution"
        : trust?.verdict === "not_trustworthy"
          ? "High risk"
          : null;

  return (
    <div className="trust-person">
      <div className="trust-head">
        <div className="min-w-0">
          <p className="trust-section-label mb-0">{title}</p>
          <p className="truncate text-[14px] font-semibold">{user?.name ?? "—"}</p>
        </div>
        {trust ? (
          <div className="text-right shrink-0">
            <p className="trust-score-inline">
              {trust.score}/100
              {status ? <span className="meta font-normal"> · {status}</span> : null}
            </p>
            <div className="mt-1">
              <TrustChip score={trust.score} verdict={trust.verdict} />
            </div>
          </div>
        ) : (
          <span className="badge badge-neutral shrink-0">Not rated</span>
        )}
      </div>

      {user ? (
        <div className="mt-2 space-y-0.5">
          <div className="trust-row good">
            <span className="mark">✓</span>
            <span>{user.completedDeals} completed deals</span>
          </div>
          {user.cancellations > 0 ? (
            <div className="trust-row warn">
              <span className="mark">⚠</span>
              <span>{user.cancellations} cancellations</span>
            </div>
          ) : (
            <div className="trust-row good">
              <span className="mark">✓</span>
              <span>Low cancellation rate</span>
            </div>
          )}
          {user.noShows > 0 ? (
            <div className="trust-row warn">
              <span className="mark">⚠</span>
              <span>{user.noShows} no-shows</span>
            </div>
          ) : null}
          {user.itemNotAsDescribed > 0 ? (
            <div className="trust-row risk">
              <span className="mark">⚠</span>
              <span>{user.itemNotAsDescribed} not as described</span>
            </div>
          ) : null}
        </div>
      ) : null}

      {positives.slice(0, 2).map((f) => (
        <div key={f.id} className="trust-row good">
          <span className="mark">✓</span>
          <span>{f.message}</span>
        </div>
      ))}
      {warnings.slice(0, 2).map((f) => (
        <div
          key={f.id}
          className={`trust-row ${f.severity === "high" ? "risk" : "warn"}`}
        >
          <span className="mark">⚠</span>
          <span>{f.message}</span>
        </div>
      ))}
    </div>
  );
}

export function TrustPanel({
  seller,
  buyer,
  rating,
  loading,
  error,
  source,
  onRefresh,
}: {
  seller?: User;
  buyer?: User;
  rating?: RateDealResponse;
  loading: boolean;
  error: string | null;
  source: string | null;
  onRefresh: () => void;
}) {
  return (
    <aside className="card trust-panel">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-[15px] font-semibold">Safety</h2>
        <button
          type="button"
          onClick={onRefresh}
          disabled={loading}
          className="btn btn-secondary btn-sm"
        >
          {loading ? "Checking…" : "Refresh"}
        </button>
      </div>

      <PersonBlock title="Seller" user={seller} trust={rating?.seller} />
      <PersonBlock title="Buyer" user={buyer} trust={rating?.buyer} />

      {rating ? (
        <div className="safety-note">
          <h3>Safety note</h3>
          <p>{rating.advice}</p>
          {rating.adviceMy ? <p className="my-text mt-2">{rating.adviceMy}</p> : null}
        </div>
      ) : (
        <p className="meta">Refresh after chatting to load reputation signals.</p>
      )}

      {error ? <p className="alert-banner alert-error text-xs">{error}</p> : null}
      {source ? <p className="meta text-[11px]">Source · {source}</p> : null}
    </aside>
  );
}
