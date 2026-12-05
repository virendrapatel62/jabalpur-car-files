import { isRealUrl } from "../../lib/format";

export default function SafeLink({ href, children, className = "text-link" }) {
  if (!isRealUrl(href)) return null;
  return (
    <a href={href.trim()} className={className} target="_blank" rel="noreferrer noopener">
      {children}
    </a>
  );
}
