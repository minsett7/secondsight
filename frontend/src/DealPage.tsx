import { FormEvent, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import QRCode from "qrcode";
import { useStore } from "./store";
import { getUser, kyat } from "./types";

export function DealPage() {
  const { id } = useParams<{ id: string }>();
  const { state, confirm, switchTo } = useStore();
  const deal = state.deals.find((d) => d.id === id);
  const listing = deal ? state.listings.find((l) => l.id === deal.listingId) : undefined;
  const [code, setCode] = useState("");
  const [qr, setQr] = useState<string | null>(null);
  const [mismatch, setMismatch] = useState(false);

  useEffect(() => {
    if (!deal?.meetupCode) return;
    QRCode.toDataURL(`secondsight://deal/${deal.id}/${deal.meetupCode}`, {
      margin: 1,
      width: 280,
      color: { dark: "#1a1a1a", light: "#ffffff" },
    })
      .then(setQr)
      .catch(() => setQr(null));
  }, [deal?.id, deal?.meetupCode]);

  if (!deal || !listing) {
    return <p className="meta">Deal not found. Go back to the listing chat.</p>;
  }

  const seller = getUser(state, deal.sellerId);
  const buyer = getUser(state, deal.buyerId);
  const done = deal.status === "completed";

  const formattedKey = deal.meetupCode
    ? deal.meetupCode.length === 6
      ? `${deal.meetupCode.slice(0, 3)} ${deal.meetupCode.slice(3)}`
      : deal.meetupCode
    : "";

  async function onConfirm(e: FormEvent) {
    e.preventDefault();
    if (!deal) return;
    const ok = await confirm(deal.id, code);
    setMismatch(!ok);
  }

  return (
    <div className="card deal-card">
      {done ? (
        <>
          <div className="success-icon" aria-hidden>
            ✓
          </div>
          <h1 className="page-title" style={{ fontSize: 26 }}>
            Transaction completed
          </h1>
          <p className="meta mt-2">
            {listing.title} · {kyat(listing.priceKyat)}
          </p>
          <p className="meta mt-4">
            Both histories now include this completed meetup.
          </p>
          <div className="mt-5 text-left surface p-3 space-y-2">
            <p className="meta">
              Seller completed deals:{" "}
              <strong style={{ color: "var(--ink)" }}>
                {Math.max(0, (seller?.completedDeals ?? 0) - 1)} → {seller?.completedDeals ?? 0}
              </strong>
            </p>
            <p className="meta">
              Buyer completed purchases:{" "}
              <strong style={{ color: "var(--ink)" }}>
                {Math.max(0, (buyer?.completedDeals ?? 0) - 1)} → {buyer?.completedDeals ?? 0}
              </strong>
            </p>
          </div>
          <Link to="/" className="btn btn-primary btn-block mt-6">
            Continue shopping
          </Link>
        </>
      ) : (
        <>
          <p className="meta">Order confirmation</p>
          <h1 className="page-title mt-1" style={{ fontSize: 26 }}>
            Deal approved
          </h1>
          <p className="meta mt-2">
            {listing.title}
            {" · "}
            {kyat(listing.priceKyat)}
          </p>
          <p className="meta">
            {buyer?.name} ↔ {seller?.name}
            {deal.meetupPlace ? ` · ${deal.meetupPlace}` : ""}
          </p>

          <div className="meetup-key-box">
            <p className="trust-section-label mb-0">Meetup code</p>
            <p className="meetup-code">{formattedKey}</p>
            {qr ? <img src={qr} alt="Meetup QR" className="meetup-qr" /> : null}
          </div>

          <div className="safety-note mt-4 text-left">
            <h3>Safety notice</h3>
            <p>
              Meet in a public place. Show this code or QR, then enter it below to mark the
              purchase complete.
            </p>
          </div>

          <form
            onSubmit={(e) => void onConfirm(e)}
            className="mx-auto mt-5 flex w-full max-w-sm flex-col gap-2 sm:flex-row"
          >
            <input
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Enter meetup code"
              className="field min-w-0 flex-1 text-center font-mono tracking-widest"
            />
            <button type="submit" className="btn btn-primary shrink-0">
              Complete transaction
            </button>
          </form>
          {mismatch ? (
            <p className="alert-banner alert-error mt-3 text-sm">That key does not match.</p>
          ) : null}

          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => void switchTo(deal.buyerId)}
            >
              View as buyer
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => void switchTo(deal.sellerId)}
            >
              View as seller
            </button>
            <Link to={`/listing/${listing.id}/chat`} className="btn btn-ghost btn-sm">
              Back to chat
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
