import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import EventCard from "../components/cards/EventCard";
import PageMeta from "../components/seo/PageMeta";
import DataGate from "../components/ui/DataGate";
import EmptyState from "../components/ui/EmptyState";
import { CATEGORY_LABELS } from "../lib/constants";
import { eventMatchesQuery, orderedEvents } from "../lib/events";

export default function Timeline() {
  return (
    <DataGate>
      {(data) => <TimelineView timeline={data.timeline} countNote={data.caseRecord?.summary?.countNote} />}
    </DataGate>
  );
}

function TimelineView({ timeline, countNote }) {
  const [params, setParams] = useSearchParams();
  const category = params.get("category") || "all";
  const query = params.get("q") || "";
  const order = params.get("order") === "asc" ? "asc" : "desc";

  const categories = useMemo(() => {
    const present = new Set(timeline.map((event) => event.category).filter(Boolean));
    return [...present].map((key) => ({
      key,
      label: CATEGORY_LABELS[key] || key,
    }));
  }, [timeline]);

  const activeCategory = categories.some((item) => item.key === category) ? category : "all";

  const visible = useMemo(() => {
    return orderedEvents(
      timeline.filter((event) => {
        const categoryOk = activeCategory === "all" || event.category === activeCategory;
        return categoryOk && eventMatchesQuery(event, query);
      }),
      order,
    );
  }, [timeline, activeCategory, query, order]);

  function updateParam(key, value) {
    const next = new URLSearchParams(params);
    if (!value || value === "all" || value === "desc") next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  }

  return (
    <div className="page-wrap py-12">
      <PageMeta
        title="Timeline"
        path="/timeline"
        description="Date-wise record of the owner's reported purchase, AMT fault events, a noise complaint, and a warranty dispute."
      />
      <p className="eyebrow">Chronology</p>
      <h1 className="mt-3 font-display text-4xl text-paper md:text-5xl">Timeline</h1>
      <p className="mt-4 max-w-2xl text-muted">
        Entries are the owner&apos;s account unless a verification line identifies a document or a written response. This is not a legal or technical determination.
      </p>
      {countNote ? <p className="mt-4 max-w-2xl border-l-2 border-amber-deep pl-3 text-sm text-muted">{countNote}</p> : null}

      <div className="no-print mt-8 grid gap-4 md:grid-cols-[1fr_auto]">
        <div>
          <label htmlFor="timeline-search" className="eyebrow">
            Search
          </label>
          <input
            id="timeline-search"
            value={query}
            onChange={(event) => updateParam("q", event.target.value)}
            placeholder="Title, description, date, or location"
            className="mt-2 w-full border border-line bg-ink px-3 py-2 text-paper placeholder:text-muted/70"
          />
        </div>
        <div>
          <p className="eyebrow">Order</p>
          <div className="mt-2 flex gap-2" role="group" aria-label="Sort order">
            <button type="button" className={order === "desc" ? "btn-primary" : "btn-ghost"} aria-pressed={order === "desc"} onClick={() => updateParam("order", "desc")}>
              Newest
            </button>
            <button type="button" className={order === "asc" ? "btn-primary" : "btn-ghost"} aria-pressed={order === "asc"} onClick={() => updateParam("order", "asc")}>
              Oldest
            </button>
          </div>
        </div>
      </div>

      <div className="no-print mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        <button type="button" className={activeCategory === "all" ? "btn-primary" : "btn-ghost"} aria-pressed={activeCategory === "all"} onClick={() => updateParam("category", "all")}>
          All
        </button>
        {categories.map((item) => (
          <button
            key={item.key}
            type="button"
            className={activeCategory === item.key ? "btn-primary" : "btn-ghost"}
            aria-pressed={activeCategory === item.key}
            onClick={() => updateParam("category", item.key)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <p className="mt-6 text-sm text-muted">
        {visible.length} {visible.length === 1 ? "record" : "records"}
      </p>

      <div className="mt-4 grid gap-4">
        {visible.length ? (
          visible.map((event) => <EventCard key={event.id} event={event} showDetails />)
        ) : (
          <EmptyState title="No records match">Try another word, or clear the category filter.</EmptyState>
        )}
      </div>
    </div>
  );
}
