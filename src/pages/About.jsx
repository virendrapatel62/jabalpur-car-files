import PageMeta from "../components/seo/PageMeta";
import DataGate from "../components/ui/DataGate";
import Disclaimer from "../components/ui/Disclaimer";
import { formatIsoDate } from "../lib/format";

export default function About() {
  return (
    <DataGate>
      {(data) => {
        const { site, caseRecord } = data;
        const vehicle = caseRecord.vehicle || {};
        const seller = caseRecord.seller || {};
        const showChassis = Boolean(vehicle.chassisNumber);
        const showRegistration = Boolean(vehicle.registrationNumber);

        return (
          <div className="page-wrap py-12">
            <PageMeta
              title="About"
              path="/about"
              description="Why this independent public record exists, how entries are sourced, and how to request a correction."
            />
            <p className="eyebrow">About the file</p>
            <h1 className="mt-3 max-w-3xl font-display text-4xl text-paper md:text-5xl">
              An independent record, kept in public.
            </h1>
            <div className="mt-8 max-w-3xl space-y-5 text-lg leading-relaxed text-muted">
              <p>
                {site.name || "This project"} exists so one customer can keep a dated public record of a car purchase, later reports, service conversations and the response the owner is seeking. It is a documentation project. It is not a company site, a newsroom, or a place that decides fault.
              </p>
              <p>
                Dates come from the case file. Where the owner is recalling a conversation, the page says so. Where a document or video is linked, the evidence register says whether a file has actually been uploaded. An official written response, if one is added later, should be shown with its date and source, without changing its meaning.
              </p>
              <p>
                Names of vehicles and companies appear so a reader can tell what was purchased. They are not logos, and they are not a sign of affiliation.
              </p>
            </div>

            <section className="mt-12 max-w-3xl">
              <h2 className="font-display text-3xl text-paper">How to read an entry</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
                <li>Owner&apos;s account — what the owner reports happened.</li>
                <li>Service personnel reportedly said — a verbal explanation as the owner remembers it.</li>
                <li>Document confirms — only when a linked file is actually published.</li>
                <li>Official written response — only when a dated written reply is added to the file.</li>
              </ul>
              <p className="mt-4 text-muted">
                Nothing here is a finding that a vehicle is legally defective, unsafe, or the result of fraud, and it does not claim that anyone acted unlawfully.
              </p>
            </section>

            <section className="mt-12 max-w-3xl border border-line p-5">
              <h2 className="font-display text-2xl text-paper">Vehicle, as recorded</h2>
              <p className="mt-3 text-paper">
                {[vehicle.make, vehicle.model, vehicle.variant].filter(Boolean).join(" ") || "Not recorded"}
              </p>
              <p className="mt-2 text-sm text-muted">Delivery {formatIsoDate(vehicle.deliveryDate)}</p>
              {vehicle.deliveryOdometerKm != null ? (
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  Odometer at delivery: about {vehicle.deliveryOdometerKm} km. {vehicle.deliveryOdometerNote}
                </p>
              ) : null}
              {vehicle.ownerDrivenBeforeFirstFaultKm != null ? (
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Personal driving before the first reported fault: about {vehicle.ownerDrivenBeforeFirstFaultKm} km. {vehicle.ownerDrivenBeforeFirstFaultNote}
                </p>
              ) : null}
              {showChassis ? <p className="mt-3 text-sm text-muted">Chassis: {vehicle.chassisNumber}</p> : null}
              {showRegistration ? <p className="mt-2 text-sm text-muted">Registration: {vehicle.registrationNumber}</p> : null}
            </section>

            <section className="mt-8 max-w-3xl">
              <h2 className="font-display text-2xl text-paper">Seller, as recorded by the owner</h2>
              <p className="mt-3 text-paper">
                {[seller.name, seller.city, seller.country].filter(Boolean).join(", ") || "Not recorded"}
              </p>
              {seller.note ? <p className="mt-3 text-sm leading-relaxed text-muted">{seller.note}</p> : null}
            </section>

            {caseRecord.ownerPosition ? (
              <section className="mt-8 max-w-3xl">
                <h2 className="font-display text-2xl text-paper">Owner&apos;s position</h2>
                <p className="mt-3 leading-relaxed text-muted">{caseRecord.ownerPosition}</p>
                <p className="mt-2 text-sm text-muted">This is the owner&apos;s position, not a finding of this website.</p>
              </section>
            ) : null}

            {summaryNote(caseRecord) ? (
              <p className="mt-8 max-w-3xl border-l-2 border-amber-deep pl-3 text-sm text-muted">
                {caseRecord.summary?.countNote}
              </p>
            ) : null}

            <section className="mt-12 max-w-3xl">
              <h2 className="font-display text-3xl text-paper">Corrections and contact</h2>
              <p className="mt-4 leading-relaxed text-muted">
                A public contact method has not been added yet. Do not invent one, and do not send chassis numbers, registration numbers, phone numbers, private addresses, signatures or unredacted chats for publication.
              </p>
              <p className="mt-3 text-muted">
                When a correction is accepted, it should be dated in the updates log and, where needed, amended in the timeline with the source kept visible.
              </p>
            </section>

            {site.disclaimer ? (
              <div className="mt-12 max-w-3xl">
                <Disclaimer>{site.disclaimer}</Disclaimer>
              </div>
            ) : null}
          </div>
        );
      }}
    </DataGate>
  );
}

function summaryNote(caseRecord) {
  return Boolean(caseRecord.summary?.countNote);
}
