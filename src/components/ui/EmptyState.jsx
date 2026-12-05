export default function EmptyState({ title, children }) {
  return (
    <div className="border border-dashed border-line px-6 py-12 text-center">
      <p className="font-display text-2xl text-paper">{title}</p>
      {children ? <div className="mx-auto mt-3 max-w-lg text-muted">{children}</div> : null}
    </div>
  );
}
