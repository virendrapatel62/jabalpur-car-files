export default function Disclaimer({ children, compact = false }) {
  return (
    <aside className={compact ? "text-sm text-muted" : "text-sm leading-relaxed text-muted"}>
      <p className="eyebrow mb-2">Independent project</p>
      <p>{children}</p>
    </aside>
  );
}
