import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { ListingCard } from "./ListingCard";
import { useStore } from "./store";
import { CATEGORY_LABEL } from "./types";

const CATS = ["", "phone", "bike", "appliance", "other"] as const;

export function MarketPage() {
  const { state } = useStore();
  const [params, setParams] = useSearchParams();
  const q = params.get("q") || "";
  const cat = params.get("cat") || "";

  const listings = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return state.listings.filter((l) => {
      if (cat && l.category !== cat) return false;
      if (!needle) return true;
      return (
        l.title.toLowerCase().includes(needle) ||
        l.titleMy.includes(q.trim()) ||
        l.category.toLowerCase().includes(needle) ||
        l.city.toLowerCase().includes(needle)
      );
    });
  }, [state.listings, q, cat]);

  function setCat(next: string) {
    const p = new URLSearchParams(params);
    if (next) p.set("cat", next);
    else p.delete("cat");
    setParams(p, { replace: true });
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="page-title">Second-hand picks</h1>
          <p className="meta mt-1">Local deals with seller reputation you can check before you buy.</p>
        </div>
      </div>

      <div className="chip-row">
        {CATS.map((c) => (
          <button
            key={c || "all"}
            type="button"
            className={`chip ${cat === c ? "is-active" : ""}`}
            onClick={() => setCat(c)}
          >
            {c ? CATEGORY_LABEL[c] || c : "All"}
          </button>
        ))}
      </div>

      {listings.length === 0 ? (
        <p className="meta">No items match that search.</p>
      ) : (
        <div className="product-grid">
          {listings.map((l) => (
            <ListingCard
              key={l.id}
              listing={l}
              seller={state.users.find((u) => u.id === l.sellerId)}
              trust={state.ratings[l.id]?.seller}
            />
          ))}
        </div>
      )}
    </div>
  );
}
