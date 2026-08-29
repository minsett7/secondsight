import { useMemo, useState } from "react";
import { ListingCard } from "./ListingCard";
import { useStore } from "./store";

export function MarketPage() {
  const { state } = useStore();
  const [q, setQ] = useState("");
  const listings = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return state.listings.filter((l) => {
      if (!needle) return true;
      return (
        l.title.toLowerCase().includes(needle) ||
        l.titleMy.includes(q.trim()) ||
        l.category.toLowerCase().includes(needle) ||
        l.city.toLowerCase().includes(needle)
      );
    });
  }, [state.listings, q]);

  return (
    <div>
      <section className="mb-8 max-w-2xl">
        <p className="mb-2 text-xs uppercase tracking-[0.2em] text-[var(--teal)]">
          LOMTech · Second-hand market
        </p>
        <h1 className="text-4xl leading-tight sm:text-5xl" style={{ fontFamily: "var(--font-display)" }}>
          Buy and sell used goods when you can see the person, not just the listing.
        </h1>
        <p className="mt-3 max-w-xl text-[var(--ink-soft)]">
          List, search, chat. An AI chaperone rates both people until the handshake. A meetup key
          is the only way a deal is marked successful.
        </p>
      </section>
      <div className="mb-6">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search iPhone, bike, Yangon…"
          className="w-full max-w-md rounded-full border border-[var(--line)] bg-[var(--card)] px-4 py-2.5 text-sm outline-none focus:border-[var(--teal)]"
        />
      </div>
      {listings.length === 0 ? (
        <p className="text-sm text-[var(--ink-soft)]">No items match that search.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {listings.map((l) => (
            <ListingCard
              key={l.id}
              listing={l}
              seller={state.users.find((u) => u.id === l.sellerId)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
