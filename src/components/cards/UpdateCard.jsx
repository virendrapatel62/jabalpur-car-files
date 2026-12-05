import { Link } from "react-router-dom";
import { formatIsoDate, humanize } from "../../lib/format";

export default function UpdateCard({ update }) {
  return (
    <article id={update.id} className="card scroll-mt-28 p-5 md:p-6">
      <p className="eyebrow">{formatIsoDate(update.date)}</p>
      <h2 className="mt-3 font-display text-2xl text-paper md:text-3xl">{update.title}</h2>
      {update.type ? <p className="mt-2 text-sm text-muted">{humanize(update.type)}</p> : null}
      {update.body ? <p className="mt-4 leading-relaxed text-paper/90">{update.body}</p> : null}
      {update.relatedEventIds?.length ? (
        <ul className="mt-4 flex flex-wrap gap-3 text-sm">
          {update.relatedEventIds.map((id) => (
            <li key={id}>
              <Link to={`/timeline/${id}`} className="text-link">
                {id}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
