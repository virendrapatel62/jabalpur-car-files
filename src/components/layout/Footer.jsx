import { Link } from "react-router-dom";
import { formatIsoDate } from "../../lib/format";
import { useSiteData } from "../../context/SiteDataContext";
import Disclaimer from "../ui/Disclaimer";

const FOOTER_LINKS = [
  { to: "/about", label: "About" },
  { to: "/timeline", label: "Timeline" },
  { to: "/evidence", label: "Evidence" },
  { to: "/communications", label: "Communications" },
  { to: "/reels", label: "Reels" },
  { to: "/updates", label: "Updates" },
  { to: "/faq", label: "FAQ" },
];

export default function Footer() {
  const { data, status } = useSiteData();
  const site = data?.site;
  const caseRecord = data?.caseRecord;

  return (
    <footer className="mt-16 border-t border-line">
      <div className="page-wrap grid gap-10 py-12 md:grid-cols-[1.4fr_0.8fr]">
        <div>
          {status === "ready" && site?.disclaimer ? (
            <Disclaimer>{site.disclaimer}</Disclaimer>
          ) : (
            <p className="text-sm text-muted">The case file is still loading.</p>
          )}
          <div className="mt-6 border border-line bg-surface p-4 text-sm text-muted">
            <p className="eyebrow mb-2">Corrections and updates</p>
            <p>
              To request a correction, use the contact method that will be published on the About
              page. Do not send unredacted personal documents.
            </p>
          </div>
        </div>
        <div>
          <p className="eyebrow">File</p>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
            {FOOTER_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-paper hover:text-amber">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          {caseRecord?.lastReviewed ? (
            <p className="mt-6 text-sm text-muted">
              Last reviewed {formatIsoDate(caseRecord.lastReviewed)}
            </p>
          ) : null}
          {site?.domainCandidate ? (
            <p className="mt-2 text-sm text-muted">
              Domain candidate: {site.domainCandidate}. Registration and trademark review are not
              confirmed. This name is not a claim that the domain is live.
            </p>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
