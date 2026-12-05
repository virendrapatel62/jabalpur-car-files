import ReelCard from "../components/cards/ReelCard";
import PageMeta from "../components/seo/PageMeta";
import DataGate from "../components/ui/DataGate";
import EmptyState from "../components/ui/EmptyState";

export default function Reels() {
  return (
    <DataGate>
      {(data) => (
        <div className="page-wrap py-12">
          <PageMeta
            title="Reels"
            path="/reels"
            description="Instagram reels linked to this case file. A reel is embedded only when a real Instagram URL is on record."
          />
          <p className="eyebrow">Instagram</p>
          <h1 className="mt-3 font-display text-4xl text-paper md:text-5xl">Reels</h1>
          <p className="mt-4 max-w-2xl text-muted">
            Links and embeds appear only after an Instagram URL is added. Placeholders are not thumbnails of the car.
          </p>
          {data.reels.length ? (
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {data.reels.map((reel) => (
                <ReelCard key={reel.id} reel={reel} />
              ))}
            </div>
          ) : (
            <div className="mt-10">
              <EmptyState title="No reels in the file">Add a reel record when there is a real URL to publish.</EmptyState>
            </div>
          )}
        </div>
      )}
    </DataGate>
  );
}
