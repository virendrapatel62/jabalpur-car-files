/** Display labels only. Case facts stay in JSON. */

export const CATEGORY_LABELS = {
  purchase: "Purchase",
  amt_fault: "AMT fault",
  noise_complaint: "Noise complaint",
  warranty_dispute: "Warranty dispute",
  service: "Service",
  communication: "Communication",
  update: "Update",
};

export const SEVERITY_LABELS = {
  info: "Informational",
  medium: "Noted",
  high: "Significant",
  critical: "Critical report",
};

export const RESPONSE_TYPE_LABELS = {
  assistance_reported: "Assistance reported",
  verbal_explanation_reported: "Verbal explanation reported",
  assistance_requested: "Assistance requested",
  cost_request_disputed: "Cost request disputed",
};

export const EVIDENCE_TYPE_LABELS = {
  video: "Videos",
  photo: "Photos",
  purchase_document: "Purchase documents",
  service_document: "Service records",
  warranty_document: "Warranty documents",
  communication: "Communications",
};

export const EVIDENCE_TYPE_ORDER = [
  "video",
  "photo",
  "purchase_document",
  "service_document",
  "warranty_document",
  "communication",
];

export const VISIBILITY_LABELS = {
  private_until_uploaded: "Pending upload",
  public_when_uploaded: "Not uploaded yet",
  redacted_copy_required: "Redacted copy required before upload",
};

export const NAV_LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/timeline", label: "Timeline" },
  { to: "/evidence", label: "Evidence" },
  { to: "/communications", label: "Communications" },
  { to: "/reels", label: "Reels" },
  { to: "/updates", label: "Updates" },
  { to: "/about", label: "About" },
  { to: "/faq", label: "FAQ" },
];
