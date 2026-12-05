import { useRef, useState } from "react";
import { Check, Copy, Mail, MapPin, Phone, GraduationCap, FileText, ArrowUpRight } from "lucide-react";
import { Reveal, copyText, GitHubIcon, LinkedInIcon } from "./common";
import { stack, experience, caseStudies, education, profile } from "../data/profile";
import { openResume } from "../resume";
import "./sections.css";

/* ---------- Cloud stack explorer ---------- */
export function CloudStack() {
  const [active, setActive] = useState(stack[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const g = stack.find((s) => s.id === active) ?? stack[0];

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const dir = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const n = (i + dir + stack.length) % stack.length;
    setActive(stack[n].id);
    tabRefs.current[n]?.focus();
  };

  return (
    <section className="section" id="stack">
      <div className="wrap">
        <Reveal>
          <div className="section-head">
            <div>
              <span className="kicker">Multi-cloud stack</span>
              <h2>Azure first, AWS fluent, Spark everywhere</h2>
            </div>
            <p className="lede">The tools I use in production, grouped by where they sit in a data platform, with what I actually built on each.</p>
          </div>
        </Reveal>
        <Reveal delay={80}>
          <div className="stack card">
            <div className="stack-tabs" role="tablist" aria-label="Technology groups">
              {stack.map((s, i) => (
                <button
                  key={s.id}
                  ref={(el) => { tabRefs.current[i] = el; }}
                  role="tab"
                  id={`tab-${s.id}`}
                  aria-selected={active === s.id}
                  aria-controls={`panel-${s.id}`}
                  tabIndex={active === s.id ? 0 : -1}
                  className={active === s.id ? "on" : ""}
                  onClick={() => setActive(s.id)}
                  onKeyDown={(e) => onKey(e, i)}
                >
                  <span>{s.label}</span>
                  {s.primary && <em>Primary</em>}
                  <small>{s.services.length} tools</small>
                </button>
              ))}
            </div>
            <div className="stack-panel" role="tabpanel" id={`panel-${g.id}`} aria-labelledby={`tab-${g.id}`} key={g.id}>
              <h3>{g.label}</h3>
              <p className="stack-blurb">{g.blurb}</p>
              <div className="chips">
                {g.services.map((s) => <span className="chip" key={s}>{s}</span>)}
              </div>
              <h4>What I built with it</h4>
              <ul className="used">
                {g.usedFor.map((u) => <li key={u}><Check size={16} /> <span>{u}</span></li>)}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Experience timeline ---------- */
export function Experience() {
  return (
    <section className="section" id="experience">
      <div className="wrap">
        <Reveal>
          <div className="section-head">
            <div>
              <span className="kicker">Experience</span>
              <h2>Four years of pipelines in production</h2>
            </div>
            <p className="lede">Healthcare claims at Cigna, high-volume transactional data at Green Touch. Same habit at both: build it once, make it configurable.</p>
          </div>
        </Reveal>
        <ol className="timeline">
          {experience.map((j, i) => (
            <li key={j.company} className={j.current ? "current" : ""}>
              <Reveal delay={i * 80}>
                <article className="job card">
                  <header className="job-head">
                    <div>
                      <h3>{j.role} <span className="at">at</span> {j.company}</h3>
                      <p className="job-meta"><MapPin size={14} /> {j.location}</p>
                    </div>
                    <span className={`dates ${j.current ? "live" : ""}`}>{j.dates}</span>
                  </header>
                  <div className="chips small">
                    {j.focus.map((f) => <span className="chip" key={f}>{f}</span>)}
                  </div>
                  <ul className="job-points">
                    {j.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- Case studies ---------- */
export function Work() {
  return (
    <section className="section" id="work">
      <div className="wrap">
        <Reveal>
          <div className="section-head">
            <div>
              <span className="kicker">Selected work</span>
              <h2>Problems I solved, and what changed</h2>
            </div>
            <p className="lede">Each one comes from my day-to-day work. Client data and internals stay private, so these describe the design and the outcome.</p>
          </div>
        </Reveal>
        <div className="work-grid">
          {caseStudies.map((c, i) => (
            <Reveal key={c.title} delay={(i % 3) * 70}>
              <article className="case card">
                <p className="case-metric">{c.metric}</p>
                <h3>{c.title}</h3>
                <p className="case-where">{c.where}</p>
                <dl className="case-dl">
                  <dt>Problem</dt><dd>{c.problem}</dd>
                  <dt>Built</dt><dd>{c.built}</dd>
                  <dt>Result</dt><dd>{c.result}</dd>
                </dl>
                <div className="chips small">{c.tags.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <a className="gh-cta card" href={profile.github} target="_blank" rel="noopener noreferrer">
            <GitHubIcon size={22} />
            <span><strong>More code on GitHub</strong><small>github.com/ruchithareddyg27</small></span>
            <ArrowUpRight size={20} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Education ---------- */
export function Education() {
  return (
    <section className="section" id="education">
      <div className="wrap">
        <Reveal>
          <div className="edu card">
            <span className="edu-icon"><GraduationCap size={28} /></span>
            <div className="edu-main">
              <span className="kicker">Education</span>
              <h3 className="edu-degree">{education.degree}</h3>
              <p className="edu-school">{education.school} · {education.dates} · GPA {education.gpa}</p>
              <div className="chips small">{education.coursework.map((c) => <span className="chip" key={c}>{c}</span>)}</div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Contact ---------- */
export function Contact({ onToast }: { onToast: (m: string) => void }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    const ok = await copyText(profile.email);
    setCopied(ok);
    onToast(ok ? "Email copied" : `Email: ${profile.email}`);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <section className="section contact" id="contact">
      <div className="wrap">
        <Reveal>
          <div className="contact-card card">
            <span className="kicker">Contact</span>
            <h2>Need someone to own your data pipelines?</h2>
            <p className="lede">I'm happy to talk about Data Engineer roles on Azure, AWS, or Databricks. Email is the fastest way to reach me.</p>
            <div className="contact-email">
              <a className="mono" href={`mailto:${profile.email}`}><Mail size={20} /> {profile.email}</a>
              <button className="btn btn-ghost" onClick={copy}>{copied ? <Check size={16} /> : <Copy size={16} />} {copied ? "Copied" : "Copy"}</button>
            </div>
            <div className="contact-links">
              <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><LinkedInIcon /> LinkedIn</a>
              <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noopener noreferrer"><GitHubIcon /> GitHub</a>
              <button className="btn btn-ghost" onClick={openResume}><FileText size={18} /> Resume</button>
              <span className="phone"><Phone size={16} /> {profile.phone}</span>
            </div>
          </div>
        </Reveal>
      </div>
      <footer className="wrap footer">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Built with React + TypeScript · Press <kbd>Ctrl</kbd> <kbd>K</kbd> anywhere</span>
      </footer>
    </section>
  );
}
