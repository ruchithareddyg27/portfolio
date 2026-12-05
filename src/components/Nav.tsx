import { useEffect, useState } from "react";
import { Command, Menu, X } from "lucide-react";
import "./nav.css";

export const SECTIONS = [
  { id: "pipeline", label: "Pipeline" },
  { id: "stack", label: "Cloud stack" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export default function Nav({ onOpenPalette }: { onOpenPalette: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    SECTIONS.forEach((s) => { const el = document.getElementById(s.id); if (el) io.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  return (
    <nav className={`nav ${scrolled ? "scrolled" : ""}`} aria-label="Main">
      <div className="wrap nav-inner">
        <a href="#top" className="brand" aria-label="Ruchitha Reddy, back to top">
          <span className="brand-mark">RR</span>
          <span className="brand-name">Ruchitha Reddy</span>
        </a>
        <ul className={`nav-links ${open ? "open" : ""}`}>
          {SECTIONS.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className={active === s.id ? "active" : ""} onClick={() => setOpen(false)}>{s.label}</a>
            </li>
          ))}
        </ul>
        <div className="nav-actions">
          <button className="icon-btn" onClick={onOpenPalette} aria-label="Open command palette (Ctrl+K)">
            <Command size={17} />
          </button>
          <button className="icon-btn menu-btn" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu" aria-expanded={open}>
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
    </nav>
  );
}
