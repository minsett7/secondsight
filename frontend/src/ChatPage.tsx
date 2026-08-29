import { FormEvent, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { TrustChip } from "./RiskAlert";
import { TrustPanel } from "./TrustPanel";
import { useStore } from "./store";
import {
  dealForListing,
  getUser,
  kyat,
  threadForListing,
  timeAgo,
  type Deal,
  type PersonTrust,
  type TrustFlag,
  type User,
} from "./types";

const MARK: Record<string, string> = {
  phone: "▣",
  bike: "△",
  appliance: "◇",
  other: "○",
};

export function ChatPage() {
  const { id } = useParams<{ id: string }>();
  const { state, chat, request, approve, cancel, demoChat, rate, switchTo } = useStore();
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

  const liveFlags = useMemo(() => {
    if (!rating) return [] as TrustFlag[];
    const mine = iAmSeller ? rating.buyer : rating.seller;
    return (mine?.flags ?? []).filter((f) => f.polarity === "negative").slice(0, 2);
  }, [rating, iAmSeller]);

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

  if (!listing) return <p className="meta">Listing not found.</p>;

  const counterpartyTrust = iAmSeller ? rating?.buyer : rating?.seller;
  const counterparty = iAmSeller ? buyer : seller;

  return (
    <div className="chat-layout">
      <section className="card chat-shell">
        <div className="chat-header">
          <div className="chat-thumb" aria-hidden>
            {MARK[listing.category] || "○"}
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-[15px] font-semibold">{listing.title}</h1>
            <p className="price mt-0.5" style={{ fontSize: 15 }}>
              {kyat(listing.priceKyat)}
            </p>
            <div className="mt-0.5 flex flex-wrap items-center gap-2">
              <span className="meta">{counterparty?.name}</span>
              {counterpartyTrust ? (
                <TrustChip
                  score={counterpartyTrust.score}
                  verdict={counterpartyTrust.verdict}
                />
              ) : null}
            </div>
          </div>
          <button
            type="button"
            onClick={() => void demoChat(listing.id)}
            className="btn btn-ghost btn-sm shrink-0"
          >
            Demo chat
          </button>
        </div>

        {liveFlags.length > 0 ? (
          <div className="pt-2">
            {liveFlags.map((f) => (
              <div key={f.id} className="chat-alert">
                <strong>
                  {f.severity === "high" ? "Risk signal" : "Safety notice"}
                </strong>
                {f.message}
              </div>
            ))}
          </div>
        ) : null}

        <div className="chat-messages">
          {messages.length === 0 ? (
            <p className="meta">
              No messages yet. Ask about condition, agree a public meetup, then request to buy.
            </p>
          ) : (
            messages.map((m) => {
              const mine = m.from === state.currentUserId;
              const name = getUser(state, m.from)?.name ?? "Someone";
              return (
                <div key={m.id} className={mine ? "ml-auto text-right" : ""}>
                  <p className="meta mb-0.5 text-[11px]">
                    {name} · {timeAgo(m.at)}
                  </p>
                  <p className={`bubble ${mine ? "bubble-mine" : "bubble-theirs"}`}>{m.text}</p>
                </div>
              );
            })
          )}
        </div>

        <form onSubmit={(e) => void onSend(e)} className="chat-compose">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Message about meetup time & place…"
            className="field min-w-0 flex-1"
          />
          <button type="submit" className="btn btn-primary shrink-0">
            Send
          </button>
        </form>

        <DealBar
          listingId={listing.id}
          listingTitle={listing.title}
          listingCategory={listing.category}
          deal={deal}
          buyer={buyer}
          buyerTrust={rating?.buyer}
          iAmSeller={!!iAmSeller}
          sold={listing.sold}
          onRequest={() => void request(listing.id)}
          onApprove={() => deal && void approve(deal.id)}
          onCancel={() => deal && void cancel(deal.id)}
          onSwitchBuyer={() => buyer && void switchTo(buyer.id)}
          onSwitchSeller={() => seller && void switchTo(seller.id)}
        />
      </section>

      <div className="min-w-0">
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
    </div>
  );
}

function DealBar({
  listingId,
  listingTitle,
  listingCategory,
  deal,
  buyer,
  buyerTrust,
  iAmSeller,
  sold,
  onRequest,
  onApprove,
  onCancel,
  onSwitchBuyer,
  onSwitchSeller,
}: {
  listingId: string;
  listingTitle: string;
  listingCategory: string;
  deal: Deal | undefined;
  buyer?: User;
  buyerTrust?: PersonTrust;
  iAmSeller: boolean;
  sold: boolean;
  onRequest: () => void;
  onApprove: () => void;
  onCancel: () => void;
  onSwitchBuyer: () => void;
  onSwitchSeller: () => void;
}) {
  if (sold || deal?.status === "completed") {
    return (
      <div className="request-card">
        <p className="text-[14px] font-semibold" style={{ color: "var(--good)" }}>
          ✓ Transaction completed
        </p>
      </div>
    );
  }

  if (!deal) {
    return (
      <div className="request-card">
        {!iAmSeller ? (
          <>
            <p className="text-[14px] font-semibold">Ready to buy?</p>
            <p className="meta mt-0.5">Send a request so the seller can review your profile.</p>
            <div className="request-card-actions">
              <button type="button" onClick={onRequest} className="btn btn-primary">
                Request to buy
              </button>
            </div>
          </>
        ) : (
          <p className="meta">
            Waiting for a buyer request.{" "}
            <button
              type="button"
              className="font-semibold"
              style={{ color: "var(--primary)" }}
              onClick={onSwitchBuyer}
            >
              Switch to buyer
            </button>
          </p>
        )}
      </div>
    );
  }

  if (deal.status === "requested") {
    if (iAmSeller) {
      return (
        <div className="request-card">
          <p className="trust-section-label mb-2">Order request</p>
          <div className="request-order">
            <div className="request-thumb" aria-hidden>
              {MARK[listingCategory] || "○"}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[14px] font-semibold truncate">{listingTitle}</p>
              <p className="mt-1 text-[14px] font-medium">{buyer?.name ?? "Buyer"}</p>
              <div className="mt-1 flex flex-wrap items-center gap-2">
                {buyerTrust ? (
                  <TrustChip score={buyerTrust.score} verdict={buyerTrust.verdict} />
                ) : (
                  <span className="badge badge-neutral">Trust not rated</span>
                )}
              </div>
              {buyer ? (
                <p className="meta mt-1">
                  {buyer.completedDeals} purchases · {buyer.cancellations} cancellations
                </p>
              ) : null}
            </div>
          </div>
          <div className="request-card-actions">
            <button type="button" onClick={onApprove} className="btn btn-primary">
              Accept
            </button>
            <button type="button" onClick={onCancel} className="btn btn-danger btn-sm">
              Decline
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="request-card">
        <p className="text-[14px] font-semibold">Request sent</p>
        <p className="meta mt-0.5">Waiting for the seller to accept.</p>
        <div className="request-card-actions">
          <button type="button" className="btn btn-secondary btn-sm" onClick={onSwitchSeller}>
            Switch to seller
          </button>
          <button type="button" onClick={onCancel} className="btn btn-ghost btn-sm">
            Cancel request
          </button>
        </div>
      </div>
    );
  }

  if (deal.status === "approved") {
    return (
      <div className="request-card">
        <p className="text-[14px] font-semibold">Deal approved</p>
        <p className="meta mt-0.5">Open the meetup key to complete the purchase.</p>
        <div className="request-card-actions">
          <Link to={`/deal/${deal.id}`} className="btn btn-primary">
            Open meetup key {deal.meetupCode}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="request-card">
      <span className="meta text-[11px]">{listingId}</span>
    </div>
  );
}
