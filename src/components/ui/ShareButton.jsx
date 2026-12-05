import { useState } from "react";
import { Share2 } from "lucide-react";

export default function ShareButton({ title, text }) {
  const [copied, setCopied] = useState(false);

  async function onShare() {
    const url = window.location.href;
    const payload = { title, text, url };
    if (typeof navigator.share === "function") {
      try {
        await navigator.share(payload);
        return;
      } catch (error) {
        if (error?.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button type="button" className="btn-ghost no-print" onClick={onShare}>
      <Share2 size={16} aria-hidden="true" />
      {copied ? "Link copied" : "Share"}
    </button>
  );
}
