# MASTER BUILD PROMPT — JABALPUR CAR FILES

Copy this entire document into a coding agent with this workspace (or a fresh Vite app that already contains `public/data/*.json`). Instruct the agent: **build the complete website now; do not stop at a wireframe.**

---

Act as a senior React engineer, product designer, UX writer, SEO specialist and accessibility specialist.

Build a complete, polished, production-ready React.js website named **Jabalpur Car Files**. Ship a runnable app, not a sketch.

## 0. Non-negotiable constraints

1. This is an **independent customer documentation project**. It is not an official Tata, dealership, service-centre, complaint-portal or news website. Do not imply affiliation, endorsement or official status.
2. **JSON in `public/data/` is the only source of case facts.** Fetch it at runtime. Never hardcode incident dates, counts, quotes, names, locations, evidence URLs or reel URLs in components.
3. **Do not invent data.** Empty strings, `null`, missing times, missing URLs, missing job-card numbers, missing amounts and missing Instagram links are intentional. Render honest empty states.
4. Distinguish source types in the UI:
   - owner's account
   - service personnel reportedly said
   - document confirms
   - official written response
5. Do **not** state that the vehicle is legally defective, unsafe, fraudulent, or that any person or company acted unlawfully. Present the owner's concerns as the owner's position.
6. Do **not** call any issue “fixed” unless a record in JSON supports that status. “Reported as resolved for the time being” is not “fixed”.
7. Do not use Tata logos, brand marks, dealership logos or copied corporate design.
8. Do not fabricate thumbnails, document previews, videos, Instagram embeds or testimonials.
9. Do not publish chassis number, registration number, phone numbers, private addresses, signatures, personal emails or unredacted third-party data. Those fields in JSON are empty by design; keep them empty and never invent them.
10. Do not add fake counters, fake live status, fake comments, fake company-response badges or fake “verified by” seals.

---

## 1. Product purpose

Create a public case-file website that records one customer's experience with a Tata Altroz CNG AMT purchased in Jabalpur.

The site must present:

- a factual, date-wise timeline of reported incidents
- service interactions and communications
- a warranty / payment dispute as reported by the owner
- an evidence register
- Instagram reel placeholders (links only when supplied)
- current status and public updates

Tone: firm, calm, factual, transparent, human. Credibility over drama. No clickbait, insults, exaggerated claims or accusations.

Default language: concise clear English. Optional Hindi / Hinglish labels only where they help (for example “AMT FAULT”, “khatt-khatt”). Do not bilingual-spam the UI.

---

## 2. Tech stack

| Requirement | Decision |
|---|---|
| Framework | React 18+ with Vite |
| Language | JavaScript only. No TypeScript unless the user later asks. |
| Routing | React Router v6+ |
| Styling | Tailwind CSS. If Tailwind cannot be installed, use clean global CSS with the same tokens. |
| Icons | `lucide-react` |
| Data | Local JSON via `fetch('/data/filename.json')` |
| Backend | None for v1 |
| Analytics | None unless asked |
| Auth | None |

### App structure (required)

```text
src/
  main.jsx
  App.jsx
  index.css
  lib/
    data.js              // fetchers + error wrapping
    format.js            // dates, times, empty-link helpers
    constants.js         // category / severity maps (labels only, not facts)
  context/
    SiteDataContext.jsx  // optional; or a useCaseData hook that loads all JSON once
  components/
    layout/              // Header, Footer, MobileNav, Layout, SkipLink
    ui/                  // StatusBadge, SeverityLabel, SourceNote, EmptyState, LoadingState, ErrorState, Disclaimer
    cards/               // EventCard, UpdateCard, EvidenceCard, ReelCard, SnapshotCard
    seo/                 // PageMeta (document title + meta tags)
  pages/
    Home.jsx
    Timeline.jsx
    EventDetail.jsx
    Evidence.jsx
    Communications.jsx
    Updates.jsx
    Reels.jsx
    About.jsx
    Faq.jsx
    NotFound.jsx
public/
  data/                  // already provided — do not rewrite facts
  robots.txt
  sitemap.xml            // placeholder; use relative/configurable origin
```

### Data service

Create a reusable module, for example `src/lib/data.js`:

```js
/**
 * Fetch a JSON file from /data.
 * @param {string} filename e.g. "timeline.json"
 * @returns {Promise<any>}
 */
export async function loadData(filename) { /* fetch, check res.ok, json() */ }

export async function loadAllCaseData() {
  // Promise.all the seven files; throw a typed error if any fail
}
```

Handle **loading**, **error** and **empty** states on every page that depends on fetch.

Do not import JSON through Vite `import` from `src/` as the publishing workflow. Editors will change `public/data/*.json` and redeploy. Runtime `fetch` is required.

### Date / time / link helpers

- Dates in JSON are ISO `YYYY-MM-DD`. Render as Indian readable dates, e.g. `7 November 2026`.
- Times are 24-hour `HH:mm` when known. Render as `1:47 PM` (or keep 24-hour consistently; pick one and use it everywhere). If `time` is `null`, do not invent a time.
- Prefer `dateLabel` from timeline events when present.
- `isRealUrl(value)` — true only for non-empty strings that look like `http://` or `https://`.
- Never render `<a href="">` or `<a href="#">` for missing evidence / reels.

### Publishing workflow (document in README)

v1 content updates = edit JSON in `public/data/` → rebuild / redeploy. No CMS.

---

## 3. Visual direction

Premium **investigative-documentary / editorial case-file** aesthetic.

### Tokens

```text
Background:        #0B0C0E   (near-black charcoal)
Surface:           #14161A
Surface raised:    #1C1F26
Border:            #2A2E38
Text:              #F3EEE6   (warm off-white)
Text muted:        #B7B1A6
Accent amber:      #C9A227   (restrained; headings, focus, key rules)
Accent red:        #B23A3A   (severity critical only; never large fills)
Info:              #6E8CA0
Focus ring:        amber, 2px, offset
Font display:      a serious serif or high-contrast editorial sans for headlines
Font body:         clean grotesque / humanist sans
```

Use Google Fonts or a similar legal webfont. Suggested pairing: **Newsreader** or **Fraunces** for display, **Source Sans 3** or **IBM Plex Sans** for body. Do not use playful display fonts.

Layout language:

- Large editorial headlines
- Clear date labels
- Thin hairline dividers
- Generous vertical rhythm
- File-number / case-ID treatment (`JCF-001`) in small caps or tracked type
- Mobile-first. Verify 360px, 768px, 1024px and wide desktop in CSS (fluid grid, not only desktop)

Motion: respect `prefers-reduced-motion: reduce`. No auto-playing video. No marquee. Subtle fade/slide only.

Hero copy (use these words; pull project name / description from `site.json` where possible):

- Eyebrow: `THE CAR FILES`
- Headline: `A Customer's Story. Every Incident. Every Update.`
- Supporting: `An independent, date-wise record of a Tata Altroz CNG AMT ownership experience from Jabalpur.`

Case summary (home; may also be derived from `case.subtitle` + `case.summary` in `site.json`):

> A new-car purchase on 6 November 2026 was followed by a first reported AMT fault on 7 November. The owner reports further recurrences in Bengaluru, Pondicherry and during a December commute. This site records the events, available evidence, service interactions and the owner's ongoing replacement request.

---

## 4. Routes

| Path | Page |
|---|---|
| `/` | Home |
| `/timeline` | Timeline list |
| `/timeline/:id` | Event detail (`EVT-001` etc.) |
| `/evidence` | Evidence library |
| `/communications` | Communications log |
| `/updates` | Public updates |
| `/reels` | Instagram reels |
| `/about` | About + methodology + full disclaimer |
| `/faq` | FAQ |
| `*` | 404 |

Wrap pages in a layout with skip-to-content link, sticky compact header, and footer.

### Header

- Site name from `site.name`
- Nav: Home, Timeline, Evidence, Communications, Reels, Updates, About, FAQ
- On small screens: accessible menu button (`aria-expanded`, `aria-controls`, Escape to close, focus trap or simple inert pattern)
- Visible focus on all controls

### Footer

- Independent-project disclaimer from `site.disclaimer` (full text)
- Links: About, Timeline, Evidence, Reels, FAQ, Communications, Updates
- “Corrections & updates” placeholder (no invented email). Example: “To request a correction, use the contact method that will be published here. Do not send unredacted personal documents.”
- Case last reviewed date from `case.lastReviewed`
- Domain candidate from `site.domainCandidate` as text only — do not claim the domain is live

---

## 5. Page specifications

### `/` Home

1. Hero: project name, tagline from `site.tagline`, location from `site.location`, CTAs **Explore the timeline** → `/timeline` and **View latest update** → `/updates`.
2. Case snapshot cards from `site.case` (not hardcoded numbers):
   - Vehicle: make / model / variant
   - Delivery date
   - Reported AMT fault occurrence count
   - Distinct fault dates
   - Cities mentioned
   - Case status label
3. Visible **count note** from `case.summary.countNote` so the 5-across-4-dates figure is not misleading.
4. “What this file documents” — short list: purchase, reported AMT recurrences, noise complaint, communications, warranty dispute, evidence register, owner's replacement request.
5. Latest update card from `updates.json` (most recent `date`).
6. Latest 3 timeline events (sort by date, then time).
7. Featured reels from `reels.json`. Show a real Instagram link **only** when `instagramUrl` is a real URL; otherwise “Reel link to be added”.
8. Strong CTA to the full timeline.
9. Independent-project disclaimer.

### `/timeline`

- Data: `timeline.json`
- Default sort: newest first, with oldest/newest toggle
- Filters: `purchase`, `amt_fault`, `noise_complaint`, `warranty_dispute`, `service`, `communication`, `update` — hide a filter chip if the current dataset has zero events in that category
- Search: title, summary, details, date, location, id
- Each card: date/time, title, location, category, **neutral** severity label, summary, status label, occurrenceCount when present, evidence count, verification one-liner
- Make it obvious the event is the owner's account unless `verification` says otherwise
- Empty state when filters match nothing

### `/timeline/:id`

- Full event: title, dateLabel, location, category, severity, status, summary, details (list), occurrenceCount, verification
- Related evidence by `evidenceIds` → `evidence.json`
- Related reels by `relatedReelIds` → `reels.json`
- Related communications: show items from `communications.json` whose `date` matches the event date **or** whose `sourceDocumentIds` overlap the event `evidenceIds`. Do not invent extra links.
- Previous / next event in chronological order
- Unknown id → 404
- Never display empty or fake links

### `/evidence`

- Group by `type`: `video`, `photo`, `purchase_document`, `service_document`, `warranty_document`, `communication` (and any other types present)
- Working **View evidence** only if `url` is a real URL
- Otherwise **Not uploaded yet** / **Pending upload** based on `visibility`
- Show `verified: false` as “Not independently verified” — never as a green check
- Privacy reminder, always visible: redact phone numbers, addresses, signatures, registration/chassis numbers, personal data and third-party data before public upload
- Do not fabricate thumbnails

### `/communications`

- Data: `communications.json` (required page; do not omit)
- Chronological list
- Fields: date, channel, party, subject, summary, responseType, verification
- `exactQuote`: show only if non-empty; otherwise omit the quote block entirely
- Link source documents by `sourceDocumentIds` using the same real-URL rules
- Label clearly: reported assistance / verbal explanation / requested assistance / disputed cost request — from `responseType`, with human labels

### `/updates`

- `updates.json`, newest first
- Date, type, title, body, related event links (`/timeline/:id`)
- Do not drop related events that 404; still link by id

### `/reels`

- Gallery from `reels.json`
- Embed only when a valid Instagram URL exists (`instagramUrl` or `embedUrl`)
- Otherwise a tasteful **Reel link to be added** placeholder — no fake thumbnail
- Show part number, title, publish date if present, caption if it is not the generic placeholder *or* show caption as editable-later helper text
- Original Instagram link only when URL is real
- Related timeline events

### `/about`

- Why this independent public record exists (owner-documented experience; public memory; accountability through records — not a smear site)
- Methodology: dates, owner's account, documentary evidence, company responses, corrections
- Brand-name use: factual identification only
- Full `site.disclaimer`
- Owner position from `case.ownerPosition` as the owner's position, not as a finding
- Contact placeholder only — **do not invent an email address**
- Seller note from `case.seller.note`

### `/faq`

- Render `faq.json` as accessible accordion or definition list (`button` + `aria-expanded` if accordion)

### 404

- Calm case-file language. Link home and timeline.

---

## 6. JSON data model (preserve as-is)

Use these files exactly. Preserve IDs and relationships. Do not “clean up” facts.

| File | Shape |
|---|---|
| `public/data/site.json` | `{ site, case }` |
| `public/data/timeline.json` | `Event[]` |
| `public/data/evidence.json` | `EvidenceItem[]` |
| `public/data/communications.json` | `Communication[]` |
| `public/data/reels.json` | `Reel[]` |
| `public/data/faq.json` | `FaqItem[]` |
| `public/data/updates.json` | `Update[]` |

### `site`

```
site.name, shortName, domainCandidate, tagline, description, location, founded, language[], disclaimer
case.id, title, subtitle, status, statusLabel
case.vehicle.{ make, model, variant, deliveryDate, deliveryOdometerKm, deliveryOdometerNote, ownerDrivenBeforeFirstFaultKm, ownerDrivenBeforeFirstFaultNote, chassisNumber, registrationNumber }
case.seller.{ name, city, country, note }
case.ownerPosition
case.summary.{ reportedAmtFaultOccurrences, distinctAmtFaultDates, citiesMentioned[], firstReportedFaultDate, latestReportedFaultDate, countNote }
case.lastReviewed
```

### `Event`

```
id, date, time|null, dateLabel, title, category, severity, location, summary, details[], status, statusLabel, evidenceIds[], relatedReelIds[], verification, occurrenceCount? 
```

Categories in the initial dataset: `purchase`, `amt_fault`, `noise_complaint`, `warranty_dispute`. Also support filters for `service`, `communication`, `update` for future JSON rows.

Severity values: `info`, `medium`, `high`, `critical`. Labels must stay **neutral** (e.g. “Critical report”, not “DANGER / LETHAL / SCAM”).

### `EvidenceItem`

```
id, title, type, date|null, description, url, visibility, verified
```

### `Communication`

```
id, date, channel, party, subject, summary, sourceDocumentIds[], responseType, exactQuote, verification
```

### `Reel`

```
id, title, part, publishDate, relatedEventIds[], instagramUrl, embedUrl, thumbnailUrl, caption, status
```

### `Update`

```
id, date, title, body, type, relatedEventIds[]
```

Robust fallbacks: missing arrays → `[]`; missing strings → omit or “Not recorded”; `null` dates → “Date not recorded”.

---

## 7. Critical factual accuracy

These facts are in the dataset. Do not “round”, merge or contradict them in copy you write around the JSON.

1. **AMT count:** 5 reported occurrences across 4 dates — 1 on 7 Nov, 2 on 16 Nov, 1 on 21 Nov, 1 on 3 Dec 2026. Always show `countNote` near the number.
2. **Delivery context:** odometer ~390 km at delivery (owner: pre-delivery running). ~50 km personal driving before first reported fault.
3. **7 Nov verbal explanation** (loose connections / sensor) is the **owner's recollection**, not a verified root-cause finding.
4. **Rear-right rattling** is a **separate** complaint from AMT faults; status is reported resolved for the time being.
5. **Clutch plate 50% cost request** is reported by the owner. Exact amount, payment status, service date, service-centre legal name and written classification are **not** confirmed.
6. Dealership name in JSON is the owner's account; `seller.note` says to confirm against the invoice before treating it as legal name.
7. Named individuals appear only as the owner reported them. Do not add titles, employers or extra identity.
8. If later company responses are added to JSON, display source and date and represent them fairly, without silent paraphrase that changes meaning.

Copy you add (section titles, empty states, methodology) must not go beyond these rules.

---

## 8. Accessibility

- Semantic HTML: `header`, `nav`, `main`, `footer`, `article`, headings in order
- Skip link
- Keyboard navigation for menu, filters, accordion, cards (cards that are links should be one link, not nested interactive elements)
- Visible focus states
- Contrast: warm off-white on charcoal must meet WCAG AA
- Meaningful `alt` on any real images; placeholders are text, not fake photos
- `prefers-reduced-motion`
- Form controls (search) have labels
- 404 and error messages are actual text, not colour-only

---

## 9. SEO and sharing

- Per-page `<title>` and meta description. Pattern: `{page} — Jabalpur Car Files`
- Open Graph + Twitter card tags
- Configurable canonical base: `import.meta.env.VITE_SITE_ORIGIN` or similar. Default empty / relative. **Do not assume a registered domain.**
- Stable event IDs in URLs: `/timeline/EVT-002` (do not replace with generated slugs that break when titles change)
- `public/robots.txt` and `public/sitemap.xml` placeholders
- Share control: Web Share API when available, clipboard fallback otherwise
- Social preview image: a **placeholder** file or CSS card only. Do not imply official brand artwork
- No keyword stuffing, no deceptive titles

Domain candidate `JabalpurCarFiles.in` is **not confirmed** for availability or trademark. Display as candidate only.

---

## 10. Legal, privacy, trust

- Full independent-project disclaimer in footer and About
- Brand names only for identification and commentary
- Visible Corrections & updates placeholder
- Source / verification label on every event
- Note: this is the owner's account, not a legal or technical determination
- Evidence privacy reminder on Evidence page
- Never render empty `chassisNumber` / `registrationNumber` as if they exist

---

## 11. UX details

- Sticky compact nav
- Timeline severity labels: `info` quiet, `medium` muted, `high` amber, `critical` restrained red — not alarmist banners
- Empty states for evidence, reels, search
- JSON loading and error states with retry
- Footer IA complete
- Print-friendly enough that timeline pages remain readable (optional `@media print` that drops nav)

---

## 12. README (replace the JSON-pack README with an app README)

Must include:

1. What the project is (independent case file)
2. `npm install`, `npm run dev`, `npm run build`, `npm run preview`
3. How content is published (edit JSON, rebuild)
4. How to add:
   - a new incident (`timeline.json` + optional evidence / reel ids)
   - an evidence item
   - a communication
   - a reel
   - an update
5. **Fields still needing user input** (list exactly):
   - actual Instagram URLs (`instagramUrl` / `embedUrl`)
   - evidence file URLs after redaction
   - invoice date / redacted invoice
   - exact service dates and job cards
   - RSA ticket number
   - clutch plate estimate amount and payment status
   - official written responses
   - contact method for corrections
   - confirmation of dealership legal name on invoice
   - any factual corrections
6. Legal reminder: redact before upload; do not invent facts
7. Env: `VITE_SITE_ORIGIN` for canonical URLs when a domain exists

Keep `MASTER_BUILD_PROMPT.md` in the repo.

---

## 13. Implementation order

1. Scaffold Vite + React + JS + Tailwind + React Router + lucide-react
2. Move / keep `public/data/*.json` unchanged
3. Data layer + format helpers + global layout
4. All routes with loading/error
5. Home, Timeline, Event detail
6. Evidence, Communications, Updates, Reels, About, FAQ, 404
7. SEO, robots, sitemap placeholder, share
8. README
9. `npm run build` must succeed

---

## 14. Acceptance checklist

The agent is not done until all of the following are true:

- [ ] `npm run build` succeeds
- [ ] Every route listed in section 4 exists and is reachable from nav
- [ ] All seven JSON files are fetched; no case facts hardcoded
- [ ] Empty Instagram and evidence URLs never become fake links or embeds
- [ ] AMT count note is visible wherever the number 5 is shown
- [ ] Communications page exists and renders `communications.json`
- [ ] Event detail resolves related evidence and reels by id
- [ ] 404 for unknown event ids and unknown paths
- [ ] Disclaimer from `site.json` appears in footer
- [ ] Mobile nav is keyboard accessible
- [ ] README documents JSON editing and missing-input fields
- [ ] Visual design matches the charcoal / editorial case-file direction
- [ ] No Tata logo, no invented emails, no invented evidence

Do not stop at a wireframe. Build the complete polished first version using the supplied JSON data.
