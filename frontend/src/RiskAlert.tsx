import type { TrustFlag } from "./types";

type AlertKind = "positive" | "caution" | "risk";

function kindFor(flag: TrustFlag): AlertKind {
  if (flag.polarity === "positive") return "positive";
  if (flag.severity === "high") return "risk";
  return "caution";
}

const KIND_META: Record<AlertKind, { label: string; className: string; mark: string }> = {
  positive: { label: "Good", className: "risk-alert-positive", mark: "✓" },
  caution: { label: "Caution", className: "risk-alert-caution", mark: "⚠" },
  risk: { label: "Risk", className: "risk-alert-risk", mark: "⚠" },
};

export function RiskAlert({ flag }: { flag: TrustFlag }) {
  const kind = kindFor(flag);
  const meta = KIND_META[kind];
  return (
    <li className={`risk-alert ${meta.className}`}>
      <span className="risk-alert-mark" aria-hidden>
        {meta.mark}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[13px] leading-snug">{flag.message}</p>
      </div>
    </li>
  );
}

export function RiskAlertList({
  flags,
  emptyLabel,
}: {
  flags: TrustFlag[];
  emptyLabel?: string;
}) {
  if (!flags.length) {
    return emptyLabel ? <p className="meta">{emptyLabel}</p> : null;
  }

  return (
    <ul className="space-y-1.5">
      {flags.map((f) => (
        <RiskAlert key={f.id} flag={f} />
      ))}
    </ul>
  );
}

export function TrustChip({
  score,
  verdict,
}: {
  score: number;
  verdict: "trustworthy" | "caution" | "not_trustworthy";
}) {
  const tone =
    verdict === "trustworthy" ? "" : verdict === "caution" ? "warn" : "risk";
  return (
    <span className={`trust-mini ${tone}`}>
      {verdict === "trustworthy" ? "✓ " : ""}
      {score}/100
    </span>
  );
}
