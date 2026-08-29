import { FormEvent, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { TrustPanel } from "./TrustPanel";
import { useStore } from "./store";
import { dealForListing, getUser, threadForListing, timeAgo, type Deal } from "./types";

export function ChatPage() {
  const { id } = useParams<{ id: string }>();
  const { state, chat, request, approve, cancel, demoChat, rate, switchTo } = useStore();
  const navigate = useNavigate();
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [source, setSource] = useState<string | null>(null);

  const listing = state.listings.find((l) => l.id === id);
  const messages = useMemo(
    () => (listing ? threadForListing(state, listing.id) : []),
    [state, listing],
  );
  const deal = listing ? dealForListing(state, listing.id) : undefined;
  const seller = listing ? getUser(state, listing.sellerId) : undefined;
  const buyerId =
    deal?.buyerId ||
    messages.find((m) => m.from !== listing?.sellerId)?.from ||
    (state.currentUserId !== listing?.sellerId ? state.currentUserId : "u_buyer");
  const buyer = getUser(state, buyerId);
  const rating = listing ? state.ratings[listing.id] : undefined;
  const iAmSeller = listing?.sellerId === state.currentUserId;
  const iAmBuyer = state.currentUserId === buyerId && !iAmSeller;

  async function refreshTrust() {
    if (!listing) return;
    setLoading(true);
    setError(null);
    try {
      const next = await rate(listing.id);
      setSource(next.rateMeta?.source || "fixture");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Trust check failed");
    } finally {
      setLoading(false);
    }
  }

  async function onSend(e: FormEvent) {
    e.preventDefault();
    if (!listing || !text.trim()) return;
    await chat(listing.id, text);
    setText("");
  }

  if (!listing) return <p>Listing not found.</p>;

  return (
    <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
      <section className="flex min-h-[28rem] flex-col rounded-2xl border border-[var(--line)] bg-[var(--card)]">
        <div className="flex items-center justify-between border-b border-[var(--line)] px-4 py-3">
          <div>
            <p className="text-xs text-[var(--ink-soft)]">Chat on</p>
            <h1 className="text-lg" style={{ fontFamily: "var(--font-display)" }}>
              {listing.title}
            </h1>
          </div>
          <button
            type="button"
            onClick={() => void demoChat(listing.id)}
            className="text-xs text-[var(--teal)] hover:underline"
          >
            Load demo conversation
          </button>
        </div>
        <div className="flex flex-1 flex-col gap-2 overflow-y-auto p-4">
          {messages.length === 0 ? (
            <p className="text-sm text-[var(--ink-soft)]">
              No messages yet. Ask about condition, then agree a public meetup.
            </p>
          ) : (
            messages.map((m) => {
              const mine = m.from === state.currentUserId;
              const name = getUser(state, m.from)?.name ?? "Someone";
              return (
                <div key={m.id} className={`max-w-[85%] ${mine ? "ml-auto text-right" : ""}`}>
                  <p className="text-[10px] uppercase tracking-wide text-[var(--ink-soft)]">
                    {name} · {timeAgo(m.at)}
                  </p>
                  <p
                    className={`mt-0.5 rounded-2xl px-3 py-2 text-sm ${
                      mine ? "bg-[var(--teal)] text-[#f4efe6]" : "bg-[var(--paper)]"
                    }`}
                  >
                    {m.text}
                  </p>
                </div>
              );
            })
          )}
        </div>
        <form onSubmit={(e) => void onSend(e)} className="flex gap-2 border-t border-[var(--line)] p-3">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Agree a public place and time…"
            className="flex-1 rounded-full border border-[var(--line)] px-4 py-2 text-sm outline-none"
          />
          <button type="submit" className="rounded-full bg-[var(--ink)] px-4 py-2 text-sm text-[#f4efe6]">
            Send
          </button>
        </form>
        <DealBar
          listingId={listing.id}
          deal={deal}
          iAmSeller={!!iAmSeller}
          iAmBuyer={!!iAmBuyer}
          sold={listing.sold}
          onRequest={() => void request(listing.id)}
          onApprove={() => {
            if (!deal) return;
            void approve(deal.id).then(() => navigate(`/deal/${deal.id}`));
          }}
          onCancel={() => deal && void cancel(deal.id)}
          onSwitchBuyer={() => buyer && void switchTo(buyer.id)}
          onSwitchSeller={() => seller && void switchTo(seller.id)}
        />
      </section>
      <TrustPanel
        seller={seller}
        buyer={buyer}
        rating={rating}
        loading={loading}
        error={error}
        source={source}
        onRefresh={() => void refreshTrust()}
      />
    </div>
  );
}

function DealBar({
  listingId,
  deal,
  iAmSeller,
  iAmBuyer,
  sold,
  onRequest,
  onApprove,
  onCancel,
  onSwitchBuyer,
  onSwitchSeller,
}: {
  listingId: string;
  deal: Deal | undefined;
  iAmSeller: boolean;
  iAmBuyer: boolean;
  sold: boolean;
  onRequest: () => void;
  onApprove: () => void;
  onCancel: () => void;
  onSwitchBuyer: () => void;
  onSwitchSeller: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2 border-t border-[var(--line)] bg-[var(--paper)] px-3 py-3 text-sm">
      {sold || deal?.status === "completed" ? (
        <span className="font-medium text-[var(--teal)]">Deal successful — handshake confirmed.</span>
      ) : !deal ? (
        iAmBuyer || !iAmSeller ? (
          <button type="button" onClick={onRequest} className="rounded-full bg-[var(--teal)] px-4 py-1.5 text-[#f4efe6]">
            Request to buy
          </button>
        ) : (
          <span className="text-[var(--ink-soft)]">
            Switch to the buyer to request.{" "}
            <button type="button" className="underline" onClick={onSwitchBuyer}>
              Switch
            </button>
          </span>
        )
      ) : deal.status === "requested" ? (
        iAmSeller ? (
          <>
            <span>Buyer requested this item.</span>
            <button type="button" onClick={onApprove} className="rounded-full bg-[var(--teal)] px-3 py-1 text-[#f4efe6]">
              Approve & share key
            </button>
            <button type="button" onClick={onCancel} className="text-xs underline">
              Decline
            </button>
          </>
        ) : (
          <>
            <span>Waiting for the seller to approve.</span>
            <button type="button" className="underline" onClick={onSwitchSeller}>
              Switch to seller
            </button>
            <button type="button" onClick={onCancel} className="text-xs underline">
              Cancel request
            </button>
          </>
        )
      ) : deal.status === "approved" ? (
        iAmSeller ? (
          <Link to={`/deal/${deal.id}`} className="rounded-full bg-[var(--ink)] px-4 py-1.5 text-[#f4efe6]">
            Show meetup key {deal.meetupCode}
          </Link>
        ) : (
          <Link to={`/deal/${deal.id}`} className="rounded-full bg-[var(--ink)] px-4 py-1.5 text-[#f4efe6]">
            Type the meetup key
          </Link>
        )
      ) : null}
      <span className="ml-auto text-[10px] uppercase tracking-wide text-[var(--ink-soft)]">{listingId}</span>
    </div>
  );
}
