const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/**
 * @param {string | null | undefined} iso YYYY-MM-DD
 * @returns {string}
 */
export function formatIsoDate(iso) {
  if (!iso || typeof iso !== "string") return "Date not recorded";
  const [year, month, day] = iso.split("-").map(Number);
  if (!year || !month || !day) return iso;
  return dateFormatter.format(new Date(Date.UTC(year, month - 1, day)));
}

/**
 * @param {string | null | undefined} hhmm 24-hour HH:mm
 * @returns {string | null}
 */
export function formatTime(hhmm) {
  if (!hhmm || typeof hhmm !== "string") return null;
  const [hourRaw, minuteRaw] = hhmm.split(":");
  const hour = Number(hourRaw);
  const minute = Number(minuteRaw);
  if (Number.isNaN(hour) || Number.isNaN(minute)) return null;
  const period = hour >= 12 ? "PM" : "AM";
  const hour12 = hour % 12 || 12;
  return `${hour12}:${String(minute).padStart(2, "0")} ${period}`;
}

/**
 * @param {unknown} value
 * @returns {boolean}
 */
export function isRealUrl(value) {
  if (typeof value !== "string") return false;
  const trimmed = value.trim();
  return trimmed.startsWith("https://") || trimmed.startsWith("http://");
}

/**
 * @param {string | null | undefined} value
 * @returns {boolean}
 */
export function isInstagramUrl(value) {
  if (!isRealUrl(value)) return false;
  try {
    const host = new URL(value).hostname.replace(/^www\./, "");
    return host === "instagram.com";
  } catch {
    return false;
  }
}

/**
 * Use a supplied embed URL, or the official embed path for a real reel/post URL.
 * @param {{ embedUrl?: string, instagramUrl?: string }} reel
 * @returns {string | null}
 */
export function instagramEmbedSrc(reel) {
  if (isInstagramUrl(reel?.embedUrl)) return reel.embedUrl.trim();
  if (!isInstagramUrl(reel?.instagramUrl)) return null;
  try {
    const url = new URL(reel.instagramUrl.trim());
    if (!/^\/(reel|p)\//.test(url.pathname)) return null;
    const path = url.pathname.replace(/\/$/, "");
    return `https://www.instagram.com${path}/embed`;
  } catch {
    return null;
  }
}

/**
 * @param {string | null | undefined} value
 * @returns {string}
 */
export function humanize(value) {
  if (!value || typeof value !== "string") return "Not recorded";
  return value
    .replace(/_/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

/**
 * @param {unknown} value
 * @returns {any[]}
 */
export function asArray(value) {
  return Array.isArray(value) ? value : [];
}

export const PLACEHOLDER_CAPTION = "Add the original Instagram caption here.";

/**
 * @param {string | null | undefined} caption
 * @returns {boolean}
 */
export function isPlaceholderCaption(caption) {
  if (!caption || !caption.trim()) return true;
  return caption.trim() === PLACEHOLDER_CAPTION;
}
