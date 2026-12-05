import { SEVERITY_LABELS } from "../../lib/constants";

const STYLES = {
  info: "border-info/40 text-info",
  medium: "border-line text-muted",
  high: "border-amber-deep/60 text-amber",
  critical: "border-signal-deep/70 text-signal",
};

export default function SeverityLabel({ severity }) {
  if (!severity) return null;
  const label = SEVERITY_LABELS[severity] || severity;
  const style = STYLES[severity] || STYLES.medium;
  return (
    <span className={`inline-block border px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] ${style}`}>
      {label}
    </span>
  );
}
