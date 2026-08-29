import { FormEvent, useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useStore } from "./store";

export function AppShell({ children }: { children: React.ReactNode }) {
  const { state, switchTo, reset, error } = useStore();
  const me = state.users.find((u) => u.id === state.currentUserId);
  const loc = useLocation();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [q, setQ] = useState(params.get("q") || "");

  useEffect(() => {
    setQ(params.get("q") || "");
  }, [params]);

  function onSearch(e: FormEvent) {
    e.preventDefault();
    const next = new URLSearchParams(params);
    const trimmed = q.trim();
    if (trimmed) next.set("q", trimmed);
    else next.delete("q");
    navigate({ pathname: "/", search: next.toString() ? `?${next}` : "" });
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-header-inner">
          <Link to="/" className="brand">
            <span className="brand-mark">SS</span>
            <span className="brand-name">SecondSight</span>
          </Link>

          <form className="header-search" onSubmit={onSearch} role="search">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search products, cities…"
              className="search-field"
              aria-label="Search products"
            />
          </form>

          <div className="header-actions">
            <Link
              to="/"
              className={`nav-link ${loc.pathname === "/" ? "is-active" : ""}`}
            >
              Browse
            </Link>
            <Link to="/sell" className="btn btn-primary btn-sm">
              Sell
            </Link>
            <label className="role-chip">
              <span className="meta">You</span>
              <select
                value={state.currentUserId}
                onChange={(e) => void switchTo(e.target.value)}
                aria-label="Switch demo user"
              >
                {state.users.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name}
                  </option>
                ))}
              </select>
            </label>
            <button type="button" onClick={() => void reset()} className="btn btn-ghost btn-sm">
              Reset
            </button>
          </div>
        </div>
      </header>

      <div className="app-main">
        {error ? (
          <p className="alert-banner alert-error mb-4">
            {error}. Start the FastAPI server on port 8000.
          </p>
        ) : null}
        {me && loc.pathname !== "/" ? (
          <p className="meta mb-4">
            Signed in as <strong style={{ color: "var(--ink)", fontWeight: 600 }}>{me.name}</strong>
          </p>
        ) : null}
        {children}
      </div>
    </div>
  );
}
