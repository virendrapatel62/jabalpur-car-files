import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { loadAllCaseData } from "../lib/data";
import { asArray } from "../lib/format";

const SiteDataContext = createContext(null);

function normalize(raw) {
  const siteFile = raw.site || {};
  const timeline = asArray(raw.timeline).map((event, index) => ({
    ...event,
    _index: index,
    details: asArray(event.details),
    evidenceIds: asArray(event.evidenceIds),
    relatedReelIds: asArray(event.relatedReelIds),
  }));

  return {
    site: siteFile.site || {},
    caseRecord: siteFile.case || {},
    timeline,
    evidence: asArray(raw.evidence),
    communications: asArray(raw.communications),
    reels: asArray(raw.reels),
    faq: asArray(raw.faq),
    updates: asArray(raw.updates),
  };
}

export function SiteDataProvider({ children }) {
  const [status, setStatus] = useState("loading");
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");
    setError(null);

    loadAllCaseData()
      .then((raw) => {
        if (cancelled) return;
        setData(normalize(raw));
        setStatus("ready");
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err);
        setStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, [attempt]);

  const value = useMemo(
    () => ({
      status,
      data,
      error,
      reload: () => setAttempt((current) => current + 1),
    }),
    [status, data, error],
  );

  return <SiteDataContext.Provider value={value}>{children}</SiteDataContext.Provider>;
}

export function useSiteData() {
  const context = useContext(SiteDataContext);
  if (!context) {
    throw new Error("useSiteData must be used within SiteDataProvider");
  }
  return context;
}
