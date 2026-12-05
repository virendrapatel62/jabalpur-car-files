/**
 * Runtime JSON loader. Content is published by editing public/data and redeploying.
 */

export class DataLoadError extends Error {
  /**
   * @param {string} message
   * @param {string} filename
   */
  constructor(message, filename) {
    super(message);
    this.name = "DataLoadError";
    this.filename = filename;
  }
}

/**
 * Fetch a JSON file from /data.
 * @param {string} filename e.g. "timeline.json"
 * @returns {Promise<any>}
 */
export async function loadData(filename) {
  const response = await fetch(`/data/${filename}`);
  if (!response.ok) {
    throw new DataLoadError(
      `Could not load ${filename} (${response.status})`,
      filename,
    );
  }
  return response.json();
}

const FILES = {
  site: "site.json",
  timeline: "timeline.json",
  evidence: "evidence.json",
  communications: "communications.json",
  reels: "reels.json",
  faq: "faq.json",
  updates: "updates.json",
};

/**
 * Load every case file. Fails if any request fails.
 * @returns {Promise<Record<string, any>>}
 */
export async function loadAllCaseData() {
  const entries = await Promise.all(
    Object.entries(FILES).map(async ([key, filename]) => {
      const json = await loadData(filename);
      return [key, json];
    }),
  );
  return Object.fromEntries(entries);
}
