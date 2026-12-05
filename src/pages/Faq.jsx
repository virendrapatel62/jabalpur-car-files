import { useState } from "react";
import PageMeta from "../components/seo/PageMeta";
import DataGate from "../components/ui/DataGate";
import EmptyState from "../components/ui/EmptyState";

export default function Faq() {
  return (
    <DataGate>
      {(data) => <FaqView items={data.faq} />}
    </DataGate>
  );
}

function FaqView({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="page-wrap py-12">
      <PageMeta
        title="FAQ"
        path="/faq"
        description="Answers about what this independent case file is, and what it is not."
      />
      <p className="eyebrow">Questions</p>
      <h1 className="mt-3 font-display text-4xl text-paper md:text-5xl">FAQ</h1>
      {items.length ? (
        <div className="mt-8 max-w-3xl divide-y divide-line border-y border-line">
          {items.map((item, index) => {
            const open = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;
            return (
              <div key={item.question} className="py-2">
                <h2>
                  <button
                    id={buttonId}
                    type="button"
                    className="flex w-full items-center justify-between gap-4 py-3 text-left font-display text-2xl text-paper"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(open ? -1 : index)}
                  >
                    {item.question}
                    <span aria-hidden="true" className="text-amber">
                      {open ? "–" : "+"}
                    </span>
                  </button>
                </h2>
                <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!open}>
                  <p className="pb-4 leading-relaxed text-muted">{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="mt-8">
          <EmptyState title="No questions yet">FAQ entries will be read from the data file.</EmptyState>
        </div>
      )}
    </div>
  );
}
