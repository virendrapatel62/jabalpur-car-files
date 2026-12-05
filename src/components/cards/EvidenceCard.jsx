import { formatIsoDate, humanize, isRealUrl } from "../../lib/format";
import { VISIBILITY_LABELS } from "../../lib/constants";
import SafeLink from "../ui/SafeLink";

export default function EvidenceCard({ item }) {
  const hasUrl = isRealUrl(item.url);
  const pending = VISIBILITY_LABELS[item.visibility] || "Not uploaded yet";

  return (
    <article className="card flex h-full flex-col p-5">
      <p className="text-xs uppercase tracking-[0.16em] text-muted">{item.id}</p>
      <h3 className="mt-2 font-display text-2xl leading-tight text-paper">{item.title}</h3>
      <p className="mt-2 text-sm text-muted">
        {item.date ? formatIsoDate(item.date) : "Date not recorded"}
        {item.type ? ` · ${humanize(item.type)}` : ""}
      </p>
      {item.description ? <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{item.description}</p> : null}
      <p className="mt-4 text-sm text-paper">
        {item.verified ? "Marked verified in this record." : "Not independently verified."}
      </p>
      <div className="mt-4">
        {hasUrl ? (
          <SafeLink href={item.url}>View evidence</SafeLink>
        ) : (
          <p className="text-sm text-amber">{pending}</p>
        )}
      </div>
    </article>
  );
}
