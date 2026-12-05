import { Link } from "react-router-dom";
import { formatIsoDate, instagramEmbedSrc, isInstagramUrl, isPlaceholderCaption } from "../../lib/format";

export default function ReelCard({ reel }) {
  const embedSrc = instagramEmbedSrc(reel);
  const profileLink = isInstagramUrl(reel.instagramUrl) ? reel.instagramUrl.trim() : null;
  const captionMissing = isPlaceholderCaption(reel.caption);

  return (
    <article className="card flex h-full flex-col p-5">
      <p className="eyebrow">Part {reel.part || "—"}</p>
      <h3 className="mt-3 font-display text-2xl leading-tight text-paper">{reel.title}</h3>
      {reel.publishDate ? (
        <p className="mt-2 text-sm text-muted">{formatIsoDate(reel.publishDate)}</p>
      ) : (
        <p className="mt-2 text-sm text-muted">Publish date not recorded</p>
      )}
      <div className="mt-4 border border-dashed border-line bg-ink">
        {embedSrc ? (
          <iframe
            title={reel.title || "Instagram reel"}
            src={embedSrc}
            className="aspect-[9/16] max-h-[28rem] w-full"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <div className="grid min-h-40 place-items-center px-4 py-10 text-center">
            <p className="font-display text-xl text-paper">Reel link to be added</p>
            <p className="mt-2 text-sm text-muted">No Instagram URL is in the record yet.</p>
          </div>
        )}
      </div>
      <p className="mt-4 text-sm leading-relaxed text-muted">
        {captionMissing ? "Caption not added yet." : reel.caption}
      </p>
      {profileLink ? (
        <a href={profileLink} className="text-link mt-4 text-sm" target="_blank" rel="noreferrer noopener">
          Open on Instagram
        </a>
      ) : null}
      {reel.relatedEventIds?.length ? (
        <ul className="mt-4 flex flex-wrap gap-3 text-sm">
          {reel.relatedEventIds.map((id) => (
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
