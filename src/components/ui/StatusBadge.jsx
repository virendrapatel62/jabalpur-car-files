export default function StatusBadge({ children }) {
  if (!children) return null;
  return (
    <span className="inline-block border border-line px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
      {children}
    </span>
  );
}
