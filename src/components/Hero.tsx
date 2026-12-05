import { useEffect, useState } from "react";
import { ArrowRight, FileText, Command } from "lucide-react";
import NeuralMesh from "./NeuralMesh";
import { CountUp } from "./common";
import { profile, stats } from "../data/profile";
import { openResume } from "../resume";
import "./hero.css";

function useTyped(words: string[]) {
  const [i, setI] = useState(0);
  const [len, setLen] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setLen(words[0].length); return; }
    const word = words[i % words.length];
    const pause = !del && len === word.length ? 1600 : del && len === 0 ? 300 : 0;
    const id = window.setTimeout(() => {
      if (!del && len === word.length) setDel(true);
      else if (del && len === 0) { setDel(false); setI((x) => x + 1); }
      else setLen((l) => l + (del ? -1 : 1));
    }, pause || (del ? 28 : 55));
    return () => clearTimeout(id);
  }, [i, len, del, words]);
  return words[i % words.length].slice(0, len);
}

export default function Hero({ onOpenPalette }: { onOpenPalette: () => void }) {
  const typed = useTyped(profile.roles);
  return (
    <header className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <span className="kicker">Data Engineer · Azure &amp; AWS</span>
          <h1 className="hero-name">{profile.name}</h1>
          <p className="hero-role" aria-live="polite">
            <span className="mono prompt">&gt;</span> {typed}<span className="caret" aria-hidden="true" />
          </p>
          <p className="hero-tag">{profile.tagline}</p>
          <div className="hero-cta">
            <a className="btn btn-primary" href="#pipeline">See a pipeline run <ArrowRight size={18} /></a>
            <button className="btn btn-ghost" onClick={openResume}><FileText size={18} /> Resume</button>
            <button className="btn btn-ghost kbd-btn" onClick={onOpenPalette} aria-label="Open command palette">
              <Command size={16} /> <span>Press</span> <kbd>Ctrl</kbd><kbd>K</kbd>
            </button>
          </div>
        </div>

        <div className="hero-visual card">
          <div className="console-bar">
            <span className="dots"><i /><i /><i /></span>
            <span className="mono console-title">data-platform / topology</span>
            <span className="legend">
              <span><i className="lg-az" />Azure</span>
              <span><i className="lg-aws" />AWS &amp; open source</span>
            </span>
          </div>
          <div className="mesh-box"><NeuralMesh /></div>
          <p className="mesh-note">Hover a node. Raw data (amber) becomes clean data (mint) as it moves through the stack.</p>
        </div>
      </div>

      <div className="wrap">
        <dl className="stats">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <dt>{s.label}</dt>
              <dd><CountUp value={s.value} suffix={s.suffix} /></dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}
