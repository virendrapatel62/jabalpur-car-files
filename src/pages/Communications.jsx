import { Link } from "react-router-dom";
import PageMeta from "../components/seo/PageMeta";
import DataGate from "../components/ui/DataGate";
import EmptyState from "../components/ui/EmptyState";
import SafeLink from "../components/ui/SafeLink";
import SourceNote from "../components/ui/SourceNote";
import { RESPONSE_TYPE_LABELS } from "../lib/constants";
import { formatIsoDate, humanize, isRealUrl } from "../lib/format";
import { indexById, orderedEvents } from "../lib/events";

export default function Communications() {
  return (
    <DataGate>
      {(data) => {
        const items = orderedEvents(data.communications, "asc");
        const evidence = indexById(data.evidence);
        return (
          <div className="page-wrap py-12">
            <PageMeta
              title="Communications"
              path="/communications"
              description="Assistance, verbal explanations and disputed requests as recorded by the owner. Paraphrase is not presented as a company statement."
            />
            <p className="eyebrow">Recorded contact</p>
            <h1 className="mt-3 font-display text-4xl text-paper md:text-5xl">Communications</h1>
            <p className="mt-4 max-w-2xl text-muted">
              These entries are the owner&apos;s record of conversations and requests. A blank quote means no verbatim wording is on file.
            </p>
            {items.length ? (
              <ol className="mt-10 space-y-6">
                {items.map((item) => (
                  <li key={item.id} className="card p-5 md:p-6">
                    <p className="text-sm text-amber">{formatIsoDate(item.date)}</p>
                    <h2 className="mt-2 font-display text-3xl text-paper">{item.subject || "Untitled communication"}</h2>
                    <p className="mt-3 text-sm text-muted">
                      {RESPONSE_TYPE_LABELS[item.responseType] || humanize(item.responseType)}
                      {" · "}
                      {humanize(item.channel)}
                    </p>
                    {item.party ? <p className="mt-2 text-sm text-paper">Party, as recorded: {item.party}</p> : null}
                    {item.summary ? <p className="mt-4 max-w-3xl leading-relaxed text-muted">{item.summary}</p> : null}
                    {item.exactQuote?.trim() ? (
                      <blockquote className="mt-4 max-w-3xl border-l-2 border-amber-deep pl-3 text-paper">
                        {item.exactQuote}
                      </blockquote>
                    ) : null}
                    {item.sourceDocumentIds?.length ? (
                      <ul className="mt-4 space-y-2 text-sm">
                        {item.sourceDocumentIds.map((docId) => {
                          const doc = evidence.get(docId);
                          if (!doc) {
                            return (
                              <li key={docId} className="text-muted">
                                {docId} is listed, but that evidence record was not found.
                              </li>
                            );
                          }
                          return (
                            <li key={docId}>
                              <span className="text-paper">{doc.title}</span>
                              {" · "}
                              {isRealUrl(doc.url) ? (
                                <SafeLink href={doc.url}>View evidence</SafeLink>
                              ) : (
                                <span className="text-amber">Pending upload</span>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    ) : null}
                    <div className="mt-4">
                      <SourceNote>{item.verification}</SourceNote>
                    </div>
                    <Link to="/timeline" className="text-link mt-4 inline-block text-sm">
                      See the timeline
                    </Link>
                  </li>
                ))}
              </ol>
            ) : (
              <div className="mt-10">
                <EmptyState title="No communications yet">They will be listed here when added to the communications file.</EmptyState>
              </div>
            )}
          </div>
        );
      }}
    </DataGate>
  );
}
