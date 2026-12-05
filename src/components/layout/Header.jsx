import { useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "../../lib/constants";
import { useSiteData } from "../../context/SiteDataContext";
import MobileNav from "./MobileNav";

export default function Header() {
  const { data } = useSiteData();
  const [open, setOpen] = useState(false);
  const buttonRef = useRef(null);
  const siteName = data?.site?.name || "Jabalpur Car Files";
  const shortName = data?.site?.shortName || "JCF";

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/95 backdrop-blur">
      <div className="h-1 bg-amber-deep" aria-hidden="true" />
      <div className="page-wrap flex h-14 items-center justify-between gap-4">
        <NavLink to="/" className="flex min-w-0 items-center gap-3" end>
          <span className="grid h-8 w-8 shrink-0 place-items-center border border-amber-deep font-display text-[11px] text-amber">
            {shortName}
          </span>
          <span className="truncate font-display text-lg text-paper">{siteName}</span>
        </NavLink>
        <button
          ref={buttonRef}
          type="button"
          className="inline-flex items-center gap-2 border border-line px-3 py-2 text-sm md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((current) => !current)}
        >
          {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          <span>{open ? "Close" : "Menu"}</span>
        </button>
      </div>
      <nav aria-label="Primary" className="no-print hidden border-t border-line md:block">
        <div className="page-wrap flex flex-wrap gap-x-5 gap-y-2 py-2.5">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `text-sm uppercase tracking-[0.14em] ${isActive ? "text-amber" : "text-muted hover:text-paper"}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </nav>
      <MobileNav open={open} onClose={closeMenu} buttonRef={buttonRef} />
    </header>
  );
}
