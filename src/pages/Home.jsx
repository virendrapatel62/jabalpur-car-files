import { Link } from "react-router-dom";
import DataGate from "../components/ui/DataGate";
import Disclaimer from "../components/ui/Disclaimer";
import EventCard from "../components/cards/EventCard";
import ReelCard from "../components/cards/ReelCard";
import SnapshotCard from "../components/cards/SnapshotCard";
import UpdateCard from "../components/cards/UpdateCard";
import PageMeta from "../components/seo/PageMeta";
import ShareButton from "../components/ui/ShareButton";
import { formatIsoDate } from "../lib/format";
import { latestUpdate, orderedEvents } from "../lib/events";

const TOPICS = [
  ["Purchase", "The delivery record, as kept by the owner."],
  ["Reported AMT events", "Each dated report, kept separate when the record says so."],
  ["Other complaints", "Reports that the file treats as distinct from the AMT events."],
  ["Communications", "Assistance, explanations and requests as the owner recorded them."],
  ["Warranty dispute", "The owner's position on a reported cost-sharing request."],
  ["Evidence register", "Documents and videos, linked only after a real file is added."],
  ["Updates", "What has been added to the public file, and the owner's stated position."],
];

export default function Home() {
  return (
    <DataGate>
      {(data) => {
        const { site, caseRecord } = data;
        const summary = caseRecord.summary || {};
        const vehicle = caseRecord.vehicle || {};
        const recent = orderedEvents(data.timeline, "desc").slice(0, 3);
        const newestUpdate = latestUpdate(data.updates);
        const cities = Array.isArray(summary.citiesMentioned) ? summary.citiesMentioned.join(", ") : "Not recorded";

        return (
          <>
            <PageMeta
              title="Home"
              path="/"
              description={site.description || "An independent customer case file from Jabalpur."}
            />
            <section className="border-b border-line">
              <div className="page-wrap grid gap-10 py-14 md:grid-cols-[1.4fr_0.8fr] md:py-20">
                <div>
                  <p className="eyebrow">The Car Files</p>
                  <h1 className="mt-4 max-w-3xl font-display text-4xl leading-[1.05] text-paper sm:text-5xl md:text-6xl">
                    {site.tagline}
                  </h1>
                  <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{site.description}</p>
                  {site.location ? <p className="mt-4 text-sm uppercase tracking-[0.16em] text-amber">{site.location}</p> : null}
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link to="/timeline" className="btn-primary">
                      Explore the timeline
                    </Link>
                    <Link to={newestUpdate ? `/updates#${newestUpdate.id}` : "/updates"} className="btn-ghost">
                      View latest update
                    </Link>
                    <ShareButton title={site.name} text={site.tagline} />
                  </div>
                </div>
                <aside className="card h-fit p-6">
                  <p className="eyebrow">Case cover</p>
                  <p className="mt-4 font-display text-4xl text-paper">{caseRecord.id || "Case file"}</p>
                  <dl className="mt-6 space-y-4 text-sm">
                    <div>
                      <dt className="text-muted">Status</dt>
                      <dd className="mt-1 text-paper">{caseRecord.statusLabel || "Not recorded"}</dd>
                    </div>
                    <div>
                      <dt className="text-muted">File opened</dt>
                      <dd className="mt-1 text-paper">{formatIsoDate(site.founded)}</dd>
                    </div>
                    <div>
                      <dt className="text-muted">Last reviewed</dt>
                      <dd className="mt-1 text-paper">{formatIsoDate(caseRecord.lastReviewed)}</dd>
                    </div>
                  </dl>
                </aside>
              </div>
            </section>

            <section className="page-wrap py-14">
              <h2 className="font-display text-3xl text-paper md:text-4xl">Case snapshot</h2>
              <div className="mt-8 grid gap-4 md:grid-cols-3">
                <SnapshotCard
                  label="Vehicle"
                  value={[vehicle.make, vehicle.model].filter(Boolean).join(" ") || "Not recorded"}
                  note={vehicle.variant || undefined}
                />
                <SnapshotCard
                  label="Delivery"
                  value={formatIsoDate(vehicle.deliveryDate)}
                  note={[vehicle.deliveryOdometerNote, vehicle.ownerDrivenBeforeFirstFaultNote].filter(Boolean).join(" ")}
                />
                <SnapshotCard label="Case status" value={caseRecord.statusLabel || "Not recorded"} />
                <SnapshotCard
                  label="Reported AMT fault occurrences"
                  value={summary.reportedAmtFaultOccurrences ?? "Not recorded"}
                  note={summary.countNote}
                />
                <SnapshotCard
                  label="Distinct fault dates"
                  value={summary.distinctAmtFaultDates ?? "Not recorded"}
                  note={
                    summary.firstReportedFaultDate
                      ? `${formatIsoDate(summary.firstReportedFaultDate)} to ${formatIsoDate(summary.latestReportedFaultDate)}`
                      : undefined
                  }
                />
                <SnapshotCard label="Cities mentioned" value={cities} />
              </div>
            </section>

            <section className="border-y border-line bg-surface/60">
              <div className="page-wrap py-14">
                <h2 className="font-display text-3xl text-paper md:text-4xl">What this file documents</h2>
                <p className="mt-4 max-w-2xl text-muted">{caseRecord.subtitle}</p>
                <ol className="mt-8 grid gap-4 md:grid-cols-2">
                  {TOPICS.map(([title, body], index) => (
                    <li key={title} className="border border-line p-5">
                      <p className="text-xs tracking-[0.18em] text-amber">0{index + 1}</p>
                      <h3 className="mt-2 font-display text-2xl text-paper">{title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            <section className="page-wrap py-14">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h2 className="font-display text-3xl text-paper md:text-4xl">Latest update</h2>
                <Link to="/updates" className="text-link text-sm uppercase tracking-[0.14em]">
                  All updates
                </Link>
              </div>
              <div className="mt-8">
                {newestUpdate ? <UpdateCard update={newestUpdate} /> : <p className="text-muted">No updates recorded.</p>}
              </div>
            </section>

            <section className="page-wrap pb-14">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h2 className="font-display text-3xl text-paper md:text-4xl">Recent timeline</h2>
                <Link to="/timeline" className="text-link text-sm uppercase tracking-[0.14em]">
                  Read the full timeline
                </Link>
              </div>
              <div className="mt-8 grid gap-4">
                {recent.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
              <div className="mt-8">
                <Link to="/timeline" className="btn-primary">
                  Read the full timeline
                </Link>
              </div>
            </section>

            <section className="border-t border-line">
              <div className="page-wrap py-14">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <h2 className="font-display text-3xl text-paper md:text-4xl">Reels</h2>
                  <Link to="/reels" className="text-link text-sm uppercase tracking-[0.14em]">
                    Reel index
                  </Link>
                </div>
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                  {data.reels.map((reel) => (
                    <ReelCard key={reel.id} reel={reel} />
                  ))}
                </div>
              </div>
            </section>

            <section className="page-wrap pb-4">
              {site.disclaimer ? <Disclaimer>{site.disclaimer}</Disclaimer> : null}
              <p className="mt-4 text-sm text-muted">
                This file is the owner&apos;s account. It is not a legal or technical determination.
              </p>
            </section>
          </>
        );
      }}
    </DataGate>
  );
}
