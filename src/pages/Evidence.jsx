import { useMemo } from "react";
import EvidenceCard from "../components/cards/EvidenceCard";
import PageMeta from "../components/seo/PageMeta";
import DataGate from "../components/ui/DataGate";
import EmptyState from "../components/ui/EmptyState";
import { EVIDENCE_TYPE_LABELS, EVIDENCE_TYPE_ORDER } from "../lib/constants";
import { humanize } from "../lib/format";

export default function Evidence() {
  return (
    <DataGate>
      {(data) => <EvidenceView items={data.evidence} />}
    </DataGate>
  );
}

function EvidenceView({ items }) {
  const groups = useMemo(() => {
    const extras = items
      .map((item) => item.type)
      .filter((type) => type && !EVIDENCE_TYPE_ORDER.includes(type));
    const order = [...EVIDENCE_TYPE_ORDER, ...new Set(extras)];
    return order
      .map((type) => ({
        type,
        label: EVIDENCE_TYPE_LABELS[type] || humanize(type),
        items: items.filter((item) => item.type === type),
      }))
      .filter((group) => group.items.length);
  }, [items]);

  return (
    <div className="page-wrap py-12">
      <PageMeta
        title="Evidence"
        path="/evidence"
        description="Register of videos, purchase papers, service records, warranty pages and communications. Files appear only after a real URL is added."
      />
      <p className="eyebrow">Register</p>
      <h1 className="mt-3 font-display text-4xl text-paper md:text-5xl">Evidence</h1>
      <div className="mt-6 max-w-3xl border border-amber-deep/50 bg-surface p-5 text-sm leading-relaxed text-muted">
        <p className="eyebrow mb-2">Before anything is uploaded</p>
        <p>
          Redact phone numbers, addresses, signatures, registration numbers, chassis numbers, personal data and third-party data before a file is made public. Empty URLs stay empty until that work is done. This page does not invent previews.
        </p>
      </div>
      {groups.length ? (
        <div className="mt-10 space-y-12">
          {groups.map((group) => (
            <section key={group.type}>
              <h2 className="font-display text-3xl text-paper">{group.label}</h2>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {group.items.map((item) => (
                  <EvidenceCard key={item.id} item={item} />
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="mt-10">
          <EmptyState title="No evidence records yet">Items will appear here when they are added to the evidence file.</EmptyState>
        </div>
      )}
    </div>
  );
}
