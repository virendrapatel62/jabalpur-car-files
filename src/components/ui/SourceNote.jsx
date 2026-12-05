export default function SourceNote({ children }) {
  return (
    <p className="border-l-2 border-amber-deep pl-3 text-sm leading-relaxed text-muted">
      <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.18em] text-amber">
        Source / verification
      </span>
      {children || "Source not recorded."}
    </p>
  );
}
