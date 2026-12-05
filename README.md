# Jabalpur Car Files

Independent public case file for one customer’s Tata Altroz CNG AMT ownership experience, documented from Jabalpur. This is not an official Tata Motors, dealership, or service-centre website.

The pages read `public/data/*.json` at runtime. Edit those files, then rebuild. Do not invent missing evidence, Instagram links, amounts, job cards, or official responses in the interface.

`MASTER_BUILD_PROMPT.md` is the build spec this site was generated from.

## Setup

```bash
npm install
npm run dev
npm run build
npm run preview
```

`npm run dev` serves the site locally. `npm run build` writes `dist/`. `npm run preview` serves that build.

Optional: copy `.env.example` to `.env` and set `VITE_SITE_ORIGIN` (no trailing slash) when a domain exists. That value is used only for canonical URLs. Domain availability is not confirmed. The candidate name in `site.json` is not a claim that the domain is live.

## Publish a content change

1. Edit the relevant file in `public/data/`.
2. Keep existing IDs stable.
3. Leave unknown fields empty. Do not guess times, URLs, amounts, or quotes.
4. Redact phone numbers, addresses, signatures, registration and chassis numbers, and other personal or third-party data before adding a public file URL.
5. Run `npm run build` and deploy the new `dist/`.

## Add a record

### Incident

Add an object to `public/data/timeline.json`:

```json
{
  "id": "EVT-008",
  "date": "2026-12-10",
  "time": null,
  "dateLabel": "10 December 2026",
  "title": "Short factual title",
  "category": "service",
  "severity": "info",
  "location": "City, if known",
  "summary": "One or two sentences from the owner’s account.",
  "details": ["A dated point that is actually known."],
  "status": "recorded",
  "statusLabel": "Recorded",
  "evidenceIds": [],
  "relatedReelIds": [],
  "verification": "Owner-provided account."
}
```

Use a new `EVT-` id. Categories the filters already understand: `purchase`, `amt_fault`, `noise_complaint`, `warranty_dispute`, `service`, `communication`, `update`. Severity: `info`, `medium`, `high`, `critical`. If several occurrences belong in one entry, set `occurrenceCount`. If the AMT total changes, also update `case.summary` in `site.json`, including `countNote`.

### Evidence

Add an object to `public/data/evidence.json` and, if it belongs to an event, put its id in that event’s `evidenceIds`.

```json
{
  "id": "DOC-EXAMPLE-001",
  "title": "Redacted document title",
  "type": "service_document",
  "date": null,
  "description": "What the file is, once you have it.",
  "url": "",
  "visibility": "redacted_copy_required",
  "verified": false
}
```

`url` must stay empty until a real `https://` file exists. The site will not show a “View evidence” link before that.

### Communication

Add an object to `public/data/communications.json`. Leave `exactQuote` empty unless you have the verbatim words.

### Reel

Add an object to `public/data/reels.json`. Set `instagramUrl` only when you have the real Instagram URL. Leave `embedUrl` and `thumbnailUrl` empty if you do not have them. Put related event ids in `relatedEventIds`, and the reel id on those events’ `relatedReelIds`.

### Update

Add an object to `public/data/updates.json` with a new `UPD-` id, a date, and any `relatedEventIds`.

## Still needs your input

- Actual Instagram URLs (`instagramUrl` / `embedUrl`)
- Evidence file URLs after redaction
- Invoice date and a redacted invoice
- Exact service dates and job cards
- RSA ticket number
- Clutch plate estimate amount and whether any payment was made
- Official written responses
- A contact method for corrections
- Confirmation of the dealership’s legal name on the invoice
- Any factual corrections

## Legal reminder

Redact before upload. Do not publish chassis numbers, registration numbers, phone numbers, private addresses, signatures, personal email addresses, or private chats without a proper basis. Do not describe an unverified allegation as a proven fact. The interface is written to label owner-reported material as the owner’s account.
