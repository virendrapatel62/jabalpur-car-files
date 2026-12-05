import UpdateCard from "../components/cards/UpdateCard";
import PageMeta from "../components/seo/PageMeta";
import DataGate from "../components/ui/DataGate";
import EmptyState from "../components/ui/EmptyState";
import { orderedEvents } from "../lib/events";

export default function Updates() {
  return (
    <DataGate>
      {(data) => {
        const updates = orderedEvents(data.updates, "desc");
        return (
          <div className="page-wrap py-12">
            <PageMeta
              title="Updates"
              path="/updates"
              description="Public notes on what has been added to this independent case file."
            />
            <p className="eyebrow">Public log</p>
            <h1 className="mt-3 font-display text-4xl text-paper md:text-5xl">Updates</h1>
            <p className="mt-4 max-w-2xl text-muted">Newest first. Related events stay linked by their stable IDs.</p>
            {updates.length ? (
              <div className="mt-10 grid gap-4">
                {updates.map((update) => (
                  <UpdateCard key={update.id} update={update} />
                ))}
              </div>
            ) : (
              <div className="mt-10">
                <EmptyState title="No updates yet">New public notes will appear here.</EmptyState>
              </div>
            )}
          </div>
        );
      }}
    </DataGate>
  );
}
