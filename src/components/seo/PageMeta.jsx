import { useEffect } from "react";

function upsertMeta(attribute, key, content) {
  if (!content) return;
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

export default function PageMeta({ title, description, path = "/" }) {
  useEffect(() => {
    const siteName = "Jabalpur Car Files";
    const fullTitle = title.includes(siteName) ? title : `${title} — ${siteName}`;
    document.title = fullTitle;
    upsertMeta("name", "description", description);
    upsertMeta("property", "og:title", fullTitle);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:type", "website");
    upsertMeta("property", "og:site_name", siteName);
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", fullTitle);
    upsertMeta("name", "twitter:description", description);

    const origin = (import.meta.env.VITE_SITE_ORIGIN || "").replace(/\/$/, "");
    const image = origin ? `${origin}/og.svg` : "/og.svg";
    upsertMeta("property", "og:image", image);
    upsertMeta("name", "twitter:image", image);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (origin) {
      if (!canonical) {
        canonical = document.createElement("link");
        canonical.setAttribute("rel", "canonical");
        document.head.appendChild(canonical);
      }
      canonical.setAttribute("href", `${origin}${path.startsWith("/") ? path : `/${path}`}`);
      upsertMeta("property", "og:url", `${origin}${path.startsWith("/") ? path : `/${path}`}`);
    } else if (canonical) {
      canonical.remove();
    }
  }, [title, description, path]);

  return null;
}
