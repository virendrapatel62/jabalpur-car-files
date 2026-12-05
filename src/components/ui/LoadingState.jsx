export default function LoadingState({ label = "Opening the case file…" }) {
  return (
    <div className="page-wrap py-24" role="status">
      <p className="eyebrow">Loading</p>
      <p className="mt-3 font-display text-3xl text-paper">{label}</p>
    </div>
  );
}
