export default function SnapshotCard({ label, value, note }) {
  return (
    <article className="card p-5">
      <h3 className="eyebrow">{label}</h3>
      <p className="mt-3 font-display text-2xl leading-snug text-paper md:text-3xl">{value}</p>
      {note ? <p className="mt-3 text-sm leading-relaxed text-muted">{note}</p> : null}
    </article>
  );
}
