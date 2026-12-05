import { Link } from "react-router-dom";
import { useSiteData } from "../../context/SiteDataContext";
import { CATEGORY_LABELS } from "../../lib/constants";
import { reelsForEvent } from "../../lib/events";
import { formatIsoDate, formatTime } from "../../lib/format";
import SeverityLabel from "../ui/SeverityLabel";
import SourceNote from "../ui/SourceNote";
import StatusBadge from "../ui/StatusBadge";

export default function EventCard({ event, showDetails = false }) {
  const { data } = useSiteData();
  const timeLabel = formatTime(event.time);
  const category = CATEGORY_LABELS[event.category] || event.category || "Record";
  const evidenceCount = event.evidenceIds?.length || 0;
  const reelCount = reelsForEvent(event, data?.reels).length;

  return (
    <article className="card p-5 md:p-6">
      <div className="flex flex-wrap items-center gap-2">
        <p className="text-sm text-amber">{event.dateLabel || formatIsoDate(event.date)}</p>
        {timeLabel ? <p className="text-sm text-muted">{timeLabel}</p> : null}
        <span className="text-sm text-muted">{category}</span>
      </div>
      <h2 className="mt-3 font-display text-2xl leading-tight text-paper md:text-3xl">
        <Link to={`/timeline/${event.id}`} className="hover:text-amber">
          {event.title}
        </Link>
      </h2>
      {event.location ? <p className="mt-2 text-sm text-muted">{event.location}</p> : null}
      <div className="mt-4 flex flex-wrap gap-2">
        <SeverityLabel severity={event.severity} />
        <StatusBadge>{event.statusLabel}</StatusBadge>
      </div>
      {event.summary ? <p className="mt-4 leading-relaxed text-paper/90">{event.summary}</p> : null}
      {typeof event.occurrenceCount === "number" ? (
        <p className="mt-3 text-sm text-paper">
          {event.occurrenceCount} reported {event.occurrenceCount === 1 ? "occurrence" : "occurrences"} in this entry
        </p>
      ) : null}
      {showDetails && event.details?.length ? (
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
          {event.details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
      ) : null}
      <p className="mt-4 text-sm text-muted">
        Linked records: {evidenceCount}. Related reels: {reelCount}. This entry is the owner&apos;s account unless the verification line identifies a document or written response.
      </p>
      <div className="mt-4">
        <SourceNote>{event.verification}</SourceNote>
      </div>
      <Link to={`/timeline/${event.id}`} className="text-link mt-5 inline-block text-sm uppercase tracking-[0.14em]">
        Open record
      </Link>
    </article>
  );
}
