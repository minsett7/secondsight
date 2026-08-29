import { FormEvent, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import QRCode from "qrcode";
import { useStore } from "./store";
import { getUser } from "./types";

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
      width: 220,
      color: { dark: "#1b1712", light: "#fffdf8" },
    })
      .then(setQr)
      .catch(() => setQr(null));
  }, [deal?.id, deal?.meetupCode]);

  if (!deal || !listing) {
    return <p>Deal not found. Go back to the listing chat.</p>;
  }

  const seller = getUser(state, deal.sellerId);
  const buyer = getUser(state, deal.buyerId);
  const done = deal.status === "completed";
  const iAmBuyer = state.currentUserId === deal.buyerId;
  const iAmSeller = state.currentUserId === deal.sellerId;

  async function onConfirm(e: FormEvent) {
    e.preventDefault();
    const ok = await confirm(deal.id, code);
    setMismatch(!ok);
  }

  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6 text-center">
      <p className="text-xs uppercase tracking-[0.2em] text-[var(--teal)]">Meetup handshake</p>
      <h1 className="mt-2 text-3xl" style={{ fontFamily: "var(--font-display)" }}>
        {done ? "Deal successful" : iAmBuyer ? "Type the key the seller shows you" : "Show this key to the buyer"}
      </h1>
      <p className="mt-2 text-sm text-[var(--ink-soft)]">
        {listing.title} · {buyer?.name} ↔ {seller?.name}
        {deal.meetupPlace ? ` · ${deal.meetupPlace}` : ""}
      </p>

      {done ? (
        <div className="mt-8 space-y-3">
          <p className="text-lg">
            Both histories now include this completed handshake. That is how a rating starts to
            mean something.
          </p>
          <p className="text-sm text-[var(--ink-soft)]">
            {seller?.name} completed meetups: {seller?.completedDeals}. {buyer?.name}:{" "}
            {buyer?.completedDeals}.
          </p>
          <Link to="/" className="inline-block rounded-full bg-[var(--teal)] px-5 py-2 text-sm text-[#f4efe6]">
            Back to market
          </Link>
        </div>
      ) : iAmSeller ? (
        <>
          <p className="mt-8 text-xs uppercase tracking-widest text-[var(--ink-soft)]">
            Secret meetup key
          </p>
          <p
            className="mt-2 font-mono text-5xl tracking-[0.3em]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {deal.meetupCode}
          </p>
          {qr ? <img src={qr} alt="Meetup QR" className="mx-auto mt-4 h-44 w-44" /> : null}
          <p className="mt-3 text-sm text-[var(--ink-soft)]">
            Show this code or QR at the table. The buyer types it — you do not confirm from this
            side.
          </p>
          <button
            type="button"
            className="mt-6 rounded-full bg-[var(--teal)] px-5 py-2 text-sm text-[#f4efe6]"
            onClick={() => void switchTo(deal.buyerId)}
          >
            Switch to buyer to type the key
          </button>
        </>
      ) : (
        <>
          <p className="mt-8 text-xs uppercase tracking-widest text-[var(--ink-soft)]">
            Secret meetup key
          </p>
          <p
            className="mt-2 font-mono text-5xl tracking-[0.3em]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {deal.meetupCode}
          </p>
          <p className="mt-3 text-sm text-[var(--ink-soft)]">
            Type this 6-digit key to confirm you met. “Sold” is this confirm, not a chat message.
          </p>
          <form onSubmit={(e) => void onConfirm(e)} className="mx-auto mt-6 flex max-w-xs gap-2">
            <input
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Type the 6-digit key"
              className="flex-1 rounded-full border border-[var(--line)] px-4 py-2 text-center font-mono tracking-widest outline-none"
            />
            <button type="submit" className="rounded-full bg-[var(--ink)] px-4 py-2 text-sm text-[#f4efe6]">
              Confirm
            </button>
          </form>
          {mismatch ? (
            <p className="mt-2 text-sm text-[var(--rose)]">That key does not match.</p>
          ) : null}
          {iAmBuyer ? null : (
            <button
              type="button"
              className="mt-6 text-xs underline"
              onClick={() => void switchTo(deal.buyerId)}
            >
              Switch to buyer
            </button>
          )}
        </>
      )}
    </div>
  );
}
