import { asArray } from "./format";

/**
 * @param {any[]} events
 * @param {"asc" | "desc"} direction
 */
export function orderedEvents(events, direction = "asc") {
  return [...asArray(events)].sort((a, b) => {
    const byDate = String(a.date || "").localeCompare(String(b.date || ""));
    if (byDate !== 0) return direction === "asc" ? byDate : -byDate;
    const byIndex = (a._index ?? 0) - (b._index ?? 0);
    return direction === "asc" ? byIndex : -byIndex;
  });
}

/**
 * @param {any[]} list
 * @returns {Map<string, any>}
 */
export function indexById(list) {
  return new Map(asArray(list).map((item) => [item.id, item]));
}

/**
 * Reels linked from the event, or reels that list the event.
 * The initial dataset stores the link on the reel.
 * @param {any} event
 * @param {any[]} reels
 */
export function reelsForEvent(event, reels) {
  const reelIds = new Set(asArray(event?.relatedReelIds));
  return asArray(reels).filter(
    (reel) => reelIds.has(reel.id) || asArray(reel.relatedEventIds).includes(event?.id),
  );
}

/**
 * Communications that share the event date or a source document.
 * @param {any} event
 * @param {any[]} communications
 */
export function relatedCommunications(event, communications) {
  const evidenceIds = new Set(asArray(event?.evidenceIds));
  return asArray(communications).filter((item) => {
    const sameDate = Boolean(item.date) && item.date === event.date;
    const overlap = asArray(item.sourceDocumentIds).some((id) => evidenceIds.has(id));
    return sameDate || overlap;
  });
}

/**
 * @param {any} event
 * @param {string} query
 */
export function eventMatchesQuery(event, query) {
  const needle = query.trim().toLowerCase();
  if (!needle) return true;
  const haystack = [
    event.id,
    event.title,
    event.summary,
    event.date,
    event.dateLabel,
    event.location,
    event.verification,
    ...asArray(event.details),
  ]
    .filter(Boolean)
    .join("\n")
    .toLowerCase();
  return haystack.includes(needle);
}

/**
 * @param {any[]} updates
 */
export function latestUpdate(updates) {
  return orderedEvents(updates, "desc")[0] || null;
}
