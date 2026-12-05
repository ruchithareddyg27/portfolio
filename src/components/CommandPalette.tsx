import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ArrowRight, Copy, FileText, Play, Search, Mail } from "lucide-react";
import { profile } from "../data/profile";
import { SECTIONS } from "./Nav";
import { copyText, openExternal, GitHubIcon, LinkedInIcon } from "./common";
import { openResume } from "../resume";
import "./palette.css";

type Action = { id: string; label: string; hint: string; icon: ReactNode; run: () => void | Promise<void> };

export default function CommandPalette({ open, onClose, onToast }: { open: boolean; onClose: () => void; onToast: (msg: string) => void }) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions: Action[] = useMemo(() => [
    { id: "run", label: "Run the metadata-driven pipeline demo", hint: "Demo", icon: <Play size={16} />,
      run: () => { document.getElementById("pipeline")?.scrollIntoView({ behavior: "smooth" }); window.dispatchEvent(new Event("run-pipeline")); } },
    ...SECTIONS.map((s) => ({
      id: `go-${s.id}`, label: `Go to ${s.label}`, hint: "Navigate", icon: <ArrowRight size={16} />,
      run: () => document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth" }),
    })),
    { id: "copy", label: `Copy email: ${profile.email}`, hint: "Contact", icon: <Copy size={16} />,
      run: async () => onToast((await copyText(profile.email)) ? "Email copied" : `Email: ${profile.email}`) },
    { id: "mail", label: "Send an email", hint: "Contact", icon: <Mail size={16} />, run: () => { window.location.href = `mailto:${profile.email}`; } },
    { id: "li", label: "Open LinkedIn", hint: "Profile", icon: <LinkedInIcon size={16} />, run: () => openExternal(profile.linkedin) },
    { id: "gh", label: "Open GitHub", hint: "Profile", icon: <GitHubIcon size={16} />, run: () => openExternal(profile.github) },
    { id: "cv", label: "Open resume (PDF)", hint: "Resume", icon: <FileText size={16} />, run: openResume },
  ], [onToast]);

  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    return t ? actions.filter((a) => (a.label + " " + a.hint).toLowerCase().includes(t)) : actions;
  }, [q, actions]);

  useEffect(() => { if (open) { setQ(""); setSel(0); setTimeout(() => inputRef.current?.focus(), 10); } }, [open]);
  useEffect(() => { setSel(0); }, [q]);

  if (!open) return null;

  const exec = (a?: Action) => { if (!a) return; onClose(); void a.run(); };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(results.length - 1, s + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(0, s - 1)); }
    else if (e.key === "Enter") { e.preventDefault(); exec(results[sel]); }
    else if (e.key === "Escape") onClose();
  };

  return (
    <div className="palette-backdrop" onMouseDown={onClose}>
      <div className="palette card" role="dialog" aria-modal="true" aria-label="Command palette" onMouseDown={(e) => e.stopPropagation()} onKeyDown={onKey}>
        <div className="palette-input">
          <Search size={18} />
          <input ref={inputRef} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Type a command or search…" aria-label="Search commands" />
          <kbd>Esc</kbd>
        </div>
        <ul className="palette-list" role="listbox">
          {results.length === 0 && <li className="palette-empty">No matching commands</li>}
          {results.map((a, i) => (
            <li key={a.id} role="option" aria-selected={i === sel}>
              <button className={i === sel ? "sel" : ""} onMouseEnter={() => setSel(i)} onClick={() => exec(a)}>
                <span className="p-icon">{a.icon}</span>
                <span className="p-label">{a.label}</span>
                <span className="p-hint">{a.hint}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="palette-foot mono">↑ ↓ to move · Enter to run · Esc to close</div>
      </div>
    </div>
  );
}
