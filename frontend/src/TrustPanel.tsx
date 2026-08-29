import type { PersonTrust, RateDealResponse, User } from "./types";

function Badge({ verdict }: { verdict: PersonTrust["verdict"] }) {
  const label =
    verdict === "trustworthy"
      ? "Trustworthy"
      : verdict === "caution"
        ? "Caution"
        : "Not trustworthy";
  return (
    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium verdict-${verdict}`}>
      {label}
    </span>
  );
}

function Person({
  title,
  user,
  trust,
}: {
  title: string;
  user?: User;
  trust?: PersonTrust;
}) {
  return (
    <div className="rounded-xl border border-[var(--line)] bg-white/70 p-3">
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="text-[11px] uppercase tracking-wider text-[var(--ink-soft)]">{title}</p>
          <p className="font-medium">{user?.name ?? "—"}</p>
        </div>
        {trust ? (
          <div className="text-right">
            <p className="text-2xl leading-none" style={{ fontFamily: "var(--font-display)" }}>
              {trust.score}
            </p>
            <Badge verdict={trust.verdict} />
          </div>
        ) : (
          <p className="text-xs text-[var(--ink-soft)]">Not rated yet</p>
        )}
      </div>
      {user ? (
        <p className="mt-2 text-xs text-[var(--ink-soft)]">
          {user.completedDeals} done · {user.cancellations} cancels · {user.noShows} no-shows ·{" "}
          {user.avgRating.toFixed(1)}★
        </p>
      ) : null}
      {trust?.flags?.length ? (
        <ul className="mt-2 space-y-1">
          {trust.flags.map((f) => (
            <li key={f.id} className="flex gap-2 text-xs leading-snug">
              <span>{f.polarity === "positive" ? "+" : "–"}</span>
              <span>{f.message}</span>
            </li>
          ))}
        </ul>
      ) : null}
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
    <aside className="flex flex-col gap-3 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4">
      <div className="flex items-center justify-between">
        <h2 style={{ fontFamily: "var(--font-display)" }} className="text-lg">
          AI chaperone
        </h2>
        <button
          type="button"
          onClick={onRefresh}
          disabled={loading}
          className="rounded-full bg-[var(--teal)] px-3 py-1 text-xs text-[#f4efe6] disabled:opacity-60"
        >
          {loading ? "Reading…" : "Update trust"}
        </button>
      </div>
      <p className="text-xs text-[var(--ink-soft)]">
        Python FastAPI rates both people from history + this chat, and refreshes as the deal moves.
      </p>
      <Person title="Seller" user={seller} trust={rating?.seller} />
      <Person title="Buyer" user={buyer} trust={rating?.buyer} />
      {rating ? (
        <div className="rounded-xl bg-[var(--paper)] p-3 text-sm">
          <p>{rating.advice}</p>
          {rating.adviceMy ? (
            <p className="mt-1 text-[var(--ink-soft)]">{rating.adviceMy}</p>
          ) : null}
        </div>
      ) : null}
      {error ? <p className="text-xs text-[var(--rose)]">{error}</p> : null}
      {source ? (
        <p className="text-[10px] uppercase tracking-widest text-[var(--ink-soft)]">
          Source · {source}
        </p>
      ) : null}
    </aside>
  );
}
