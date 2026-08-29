import { Link } from "react-router-dom";
import { useStore } from "./store";

export function AppShell({ children }: { children: React.ReactNode }) {
  const { state, switchTo, reset, error } = useStore();
  const me = state.users.find((u) => u.id === state.currentUserId);

  return (
    <div className="mx-auto min-h-screen max-w-6xl px-4 pb-16 pt-5 sm:px-6">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3">
          <span className="seal grid h-11 w-11 place-items-center rounded-full text-sm font-semibold tracking-wide text-[#f4efe6] shadow-md">
            SS
          </span>
          <span>
            <span
              className="block text-xl leading-none"
              style={{ fontFamily: "var(--font-display)" }}
            >
              SecondSight
            </span>
            <span className="text-xs tracking-wide text-[var(--ink-soft)]">
              Trusted local trade
            </span>
          </span>
        </Link>
        <nav className="flex flex-wrap items-center gap-2">
          <Link to="/" className="rounded-full px-3 py-1.5 text-sm text-[var(--ink-soft)] hover:bg-white/60">
            Market
          </Link>
          <Link
            to="/sell"
            className="rounded-full bg-[var(--teal)] px-3.5 py-1.5 text-sm text-[#f4efe6]"
          >
            List an item
          </Link>
          <label className="flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--card)] px-3 py-1.5 text-sm">
            <span className="text-[var(--ink-soft)]">You are</span>
            <select
              className="bg-transparent font-medium outline-none"
              value={state.currentUserId}
              onChange={(e) => void switchTo(e.target.value)}
            >
              {state.users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name} · {u.city}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            onClick={() => void reset()}
            className="rounded-full px-3 py-1.5 text-xs text-[var(--ink-soft)] hover:underline"
          >
            Reset demo
          </button>
        </nav>
      </header>
      {error ? (
        <p className="mb-4 rounded-xl bg-[#f8e6e4] px-3 py-2 text-sm text-[var(--rose)]">
          {error}. Start the FastAPI server on port 8000.
        </p>
      ) : null}
      {me ? (
        <p className="mb-6 text-sm text-[var(--ink-soft)]">
          {me.name} · {me.completedDeals} completed meetups · {me.cancellations} cancels ·{" "}
          {me.noShows} no-shows
        </p>
      ) : null}
      {children}
    </div>
  );
}
