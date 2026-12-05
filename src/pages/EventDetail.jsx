import { Link, useParams } from "react-router-dom";
import EvidenceCard from "../components/cards/EvidenceCard";
import ReelCard from "../components/cards/ReelCard";
import PageMeta from "../components/seo/PageMeta";
import DataGate from "../components/ui/DataGate";
import SeverityLabel from "../components/ui/SeverityLabel";
import ShareButton from "../components/ui/ShareButton";
import SourceNote from "../components/ui/SourceNote";
import StatusBadge from "../components/ui/StatusBadge";
import { CATEGORY_LABELS, RESPONSE_TYPE_LABELS } from "../lib/constants";
import { formatIsoDate, formatTime, humanize } from "../lib/format";
import { indexById, orderedEvents, reelsForEvent, relatedCommunications } from "../lib/events";
import NotFound from "./NotFound";

export default function EventDetail() {
  const { id } = useParams();

  return (
    <DataGate>
      {(data) => {
        const chrono = orderedEvents(data.timeline, "asc");
        const event = chrono.find((item) => item.id === id);
        if (!event) return <NotFound />;

        const index = chrono.findIndex((item) => item.id === event.id);
        const earlier = index > 0 ? chrono[index - 1] : null;
        const later = index < chrono.length - 1 ? chrono[index + 1] : null;
        const evidenceById = indexById(data.evidence);
        const evidence = event.evidenceIds.map((evidenceId) => evidenceById.get(evidenceId)).filter(Boolean);
        const reels = reelsForEvent(event, data.reels);
        const communications = relatedCommunications(event, data.communications);
        const timeLabel = formatTime(event.time);

        return (
          <article className="page-wrap py-12">
            <PageMeta title={event.title} description={event.summary} path={`/timeline/${event.id}`} />
            <p className="eyebrow">{CATEGORY_LABELS[event.category] || event.category}</p>
            <p className="mt-4 text-amber">{event.dateLabel || formatIsoDate(event.date)}</p>
            {timeLabel ? <p className="mt-1 text-sm text-muted">{timeLabel}</p> : null}
            <h1 className="mt-3 max-w-4xl font-display text-4xl leading-tight text-paper md:text-5xl">{event.title}</h1>
            {event.location ? <p className="mt-4 text-muted">{event.location}</p> : null}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <SeverityLabel severity={event.severity} />
              <StatusBadge>{event.statusLabel}</StatusBadge>
              <ShareButton title={event.title} text={event.summary} />
            </div>
            {event.summary ? <p className="mt-6 max-w-3xl text-lg leading-relaxed">{event.summary}</p> : null}
            {typeof event.occurrenceCount === "number" ? (
              <p className="mt-4 text-paper">
                {event.occurrenceCount} reported {event.occurrenceCount === 1 ? "occurrence" : "occurrences"} are recorded in this entry.
              </p>
            ) : null}
            <p className="mt-4 max-w-3xl text-sm text-muted">
              This page follows the owner&apos;s account unless the verification note says a document or written response confirms it.
            </p>

            {event.details?.length ? (
              <section className="mt-10">
                <h2 className="font-display text-2xl text-paper">Details</h2>
                <ul className="mt-4 max-w-3xl list-disc space-y-3 pl-5 leading-relaxed text-muted">
                  {event.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </section>
            ) : null}

            <section className="mt-10 max-w-3xl">
              <SourceNote>{event.verification}</SourceNote>
            </section>

            <section className="mt-12">
              <h2 className="font-display text-2xl text-paper">Related evidence</h2>
              {evidence.length ? (
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  {evidence.map((item) => (
                    <EvidenceCard key={item.id} item={item} />
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-muted">No evidence records are linked to this event.</p>
              )}
            </section>

            <section className="mt-12">
              <h2 className="font-display text-2xl text-paper">Related communications</h2>
              {communications.length ? (
                <ul className="mt-4 grid gap-4">
                  {communications.map((item) => (
                    <li key={item.id} className="card p-5">
                      <p className="text-sm text-amber">{formatIsoDate(item.date)}</p>
                      <h3 className="mt-2 font-display text-2xl text-paper">{item.subject}</h3>
                      <p className="mt-2 text-sm text-muted">
                        {RESPONSE_TYPE_LABELS[item.responseType] || humanize(item.responseType)}
                        {item.party ? ` · ${item.party}` : ""}
                      </p>
                      {item.summary ? <p className="mt-3 leading-relaxed text-muted">{item.summary}</p> : null}
                      {item.exactQuote?.trim() ? (
                        <blockquote className="mt-3 border-l-2 border-line pl-3 text-paper">{item.exactQuote}</blockquote>
                      ) : null}
                      <p className="mt-3 text-sm text-muted">{item.verification}</p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-muted">No communications are linked to this date or its documents.</p>
              )}
            </section>

            <section className="mt-12">
              <h2 className="font-display text-2xl text-paper">Related reels</h2>
              {reels.length ? (
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  {reels.map((reel) => (
                    <ReelCard key={reel.id} reel={reel} />
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-muted">No reels are linked yet. Empty links are left blank on purpose.</p>
              )}
            </section>

            <nav className="mt-12 grid gap-4 border-t border-line pt-6 md:grid-cols-2" aria-label="Event">
              {earlier ? (
                <Link to={`/timeline/${earlier.id}`} className="card p-4 hover:border-amber">
                  <span className="text-xs uppercase tracking-[0.16em] text-muted">Previous</span>
                  <span className="mt-2 block font-display text-xl text-paper">{earlier.title}</span>
                </Link>
              ) : (
                <span />
              )}
              {later ? (
                <Link to={`/timeline/${later.id}`} className="card p-4 text-right hover:border-amber">
                  <span className="text-xs uppercase tracking-[0.16em] text-muted">Next</span>
                  <span className="mt-2 block font-display text-xl text-paper">{later.title}</span>
                </Link>
              ) : null}
            </nav>
          </article>
        );
      }}
    </DataGate>
  );
}
