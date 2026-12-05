import { useCallback, useEffect, useRef, useState } from "react";
import { Play, Plus, RotateCcw, Database, Workflow, Sparkles, Layers, Gem, ShieldCheck, BarChart3 } from "lucide-react";
import { Reveal } from "./common";
import "./pipeline.css";

type LoadType = "full" | "incremental";
type Row = { id: number; system: string; object: string; load: LoadType; watermark: string; target: string; active: boolean };
type Log = { id: number; tone: "info" | "ok" | "warn" | "dim"; text: string };

const START: Row[] = [
  { id: 1, system: "oracle", object: "CLAIMS", load: "incremental", watermark: "updated_at", target: "claims", active: true },
  { id: 2, system: "sqlserver", object: "dbo.POLICY", load: "incremental", watermark: "modified_ts", target: "policy", active: true },
  { id: 3, system: "rest_api", object: "/v2/providers", load: "full", watermark: "-", target: "providers", active: true },
  { id: 4, system: "adls_files", object: "members/*.parquet", load: "incremental", watermark: "file_date", target: "members", active: false },
];
const EXTRA: Omit<Row, "id">[] = [
  { system: "sqlserver", object: "dbo.PAYMENTS", load: "incremental", watermark: "paid_ts", target: "payments", active: true },
  { system: "sftp", object: "pharmacy_*.csv", load: "incremental", watermark: "file_date", target: "pharmacy", active: true },
  { system: "rest_api", object: "/v1/eligibility", load: "full", watermark: "-", target: "eligibility", active: true },
];

const STAGES = [
  { key: "lookup", label: "Lookup", sub: "read control table", icon: Database },
  { key: "foreach", label: "ForEach", sub: "fan out sources", icon: Workflow },
  { key: "bronze", label: "Bronze", sub: "ADF copy, raw", icon: Layers },
  { key: "silver", label: "Silver", sub: "Databricks clean", icon: Sparkles },
  { key: "gold", label: "Gold", sub: "Delta MERGE", icon: Gem },
  { key: "recon", label: "Reconcile", sub: "source = target", icon: ShieldCheck },
  { key: "serve", label: "Serve", sub: "Synapse, Power BI", icon: BarChart3 },
];

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const fmt = (n: number) => n.toLocaleString("en-US");

export default function PipelineDemo() {
  const [rows, setRows] = useState<Row[]>(START);
  const [extraIdx, setExtraIdx] = useState(0);
  const [view, setView] = useState<"table" | "json">("table");
  const [stage, setStage] = useState(-1);
  const [doneStages, setDoneStages] = useState<number[]>([]);
  const [current, setCurrent] = useState<number | null>(null);
  const [running, setRunning] = useState(false);
  const [logs, setLogs] = useState<Log[]>([
    { id: 0, tone: "dim", text: "# Ready. Edit the control table, then press Run. No pipeline code changes needed." },
  ]);
  const runToken = useRef(0);
  const logId = useRef(1);
  const logBox = useRef<HTMLDivElement>(null);
  const rowsRef = useRef(rows);
  rowsRef.current = rows;

  const log = (text: string, tone: Log["tone"] = "info") =>
    setLogs((l) => [...l.slice(-80), { id: logId.current++, tone, text }]);

  useEffect(() => { const b = logBox.current; if (b) b.scrollTop = b.scrollHeight; }, [logs]);

  const run = useCallback(async () => {
    if (running) return;
    const token = ++runToken.current;
    const alive = () => runToken.current === token;
    const fast = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0.15 : 1;
    const wait = (ms: number) => sleep(ms * fast);
    setRunning(true); setDoneStages([]); setCurrent(null);
    setLogs([{ id: logId.current++, tone: "dim", text: `# pl_metadata_ingest  run_id=${Math.random().toString(16).slice(2, 10)}` }]);

    const active = rowsRef.current.filter((r) => r.active);
    const step = async (i: number) => { setStage(i); await wait(420); };

    await step(0); if (!alive()) return;
    log(`Lookup   SELECT * FROM etl.control_table WHERE is_active = 1  ->  ${active.length} source(s)`);
    setDoneStages((d) => [...d, 0]);
    if (active.length === 0) {
      log("Nothing to load. Activate at least one source in the control table.", "warn");
      setStage(-1); setRunning(false); return;
    }
    await step(1); if (!alive()) return;
    log(`ForEach  fan out ${active.length} source(s), batchCount=4, parameterized dataset per row`);
    setDoneStages((d) => [...d, 1]);

    let total = 0;
    for (const r of active) {
      if (!alive()) return;
      setCurrent(r.id);
      const n = Math.round((r.load === "full" ? 180_000 : 24_000) * (0.6 + Math.random() * 0.8));
      total += n;
      await step(2);
      log(r.load === "incremental"
        ? `Copy     ${r.system}.${r.object}  ->  bronze/${r.target}   WHERE ${r.watermark} > @last_watermark   rows=${fmt(n)}`
        : `Copy     ${r.system}.${r.object}  ->  bronze/${r.target}   full load   rows=${fmt(n)}`);
      await step(3);
      const dupes = Math.floor(n * 0.002);
      log(`Silver   ${r.target}: dedupe (${fmt(dupes)} removed), cast types, null checks, schema enforced`, "info");
      await step(4);
      log(`Gold     MERGE INTO gold.${r.target}  (Delta Lake, ADLS Gen2)   upserted=${fmt(n - dupes)}`);
      await step(5);
      log(`Recon    ${r.target}: source=${fmt(n - dupes)}  target=${fmt(n - dupes)}  OK`, "ok");
      if (r.load === "incremental") log(`Watermark updated for ${r.target}  (${r.watermark} = max value loaded)`, "dim");
    }
    if (!alive()) return;
    setDoneStages([0, 1, 2, 3, 4, 5]);
    setCurrent(null);
    await step(6);
    log("Serve    Synapse views refreshed, Power BI dataset refresh triggered", "ok");
    setDoneStages([0, 1, 2, 3, 4, 5, 6]);
    log(`Run succeeded: ${active.length} source(s), ${fmt(total)} rows, 0 lines of pipeline code changed.`, "ok");
    setStage(-1);
    setRunning(false);
  }, [running]);

  useEffect(() => {
    const onRun = () => { void run(); };
    window.addEventListener("run-pipeline", onRun);
    return () => window.removeEventListener("run-pipeline", onRun);
  }, [run]);

  const reset = () => {
    runToken.current++;
    setRows(START); setExtraIdx(0); setStage(-1); setDoneStages([]); setCurrent(null); setRunning(false);
    setLogs([{ id: logId.current++, tone: "dim", text: "# Reset to the starting config." }]);
  };

  const addSource = () => {
    if (extraIdx >= EXTRA.length) return;
    const next = { ...EXTRA[extraIdx], id: Date.now() };
    setRows((r) => [...r, next]);
    setExtraIdx((i) => i + 1);
    log(`INSERT INTO etl.control_table  (${next.system}, ${next.object}, ${next.load})  ->  new source onboarded by config`, "ok");
  };

  const update = (id: number, patch: Partial<Row>) => setRows((rs) => rs.map((r) => (r.id === id ? { ...r, ...patch } : r)));

  const json = JSON.stringify(
    rows.map(({ system, object, load, watermark, target, active }) => ({
      source_system: system, source_object: object, load_type: load,
      watermark_column: watermark === "-" ? null : watermark, target_table: `gold.${target}`, is_active: active,
    })), null, 2);

  return (
    <section className="section" id="pipeline">
      <div className="wrap">
        <Reveal>
          <div className="section-head">
            <div>
              <span className="kicker">Interactive demo</span>
              <h2>A pipeline driven by metadata, not code</h2>
            </div>
            <p className="lede">
              This is the pattern behind the framework I built at Cigna. Pipelines read a control table at runtime, so adding a source or switching it to incremental is a config change. Try it.
            </p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="pipe card">
            <ol className="track" aria-label="Pipeline stages">
              {STAGES.map((s, i) => {
                const Icon = s.icon;
                const state = stage === i ? "now" : doneStages.includes(i) ? "done" : "";
                return (
                  <li key={s.key} className={`stage ${state}`}>
                    <span className="stage-icon"><Icon size={18} /></span>
                    <span className="stage-label">{s.label}</span>
                    <span className="stage-sub">{s.sub}</span>
                  </li>
                );
              })}
            </ol>

            <div className="pipe-body">
              <div className="ctl">
                <div className="ctl-head">
                  <span className="mono ctl-name">etl.control_table</span>
                  <div className="seg" role="tablist" aria-label="Config view">
                    <button role="tab" aria-selected={view === "table"} className={view === "table" ? "on" : ""} onClick={() => setView("table")}>Table</button>
                    <button role="tab" aria-selected={view === "json"} className={view === "json" ? "on" : ""} onClick={() => setView("json")}>JSON</button>
                  </div>
                </div>

                {view === "table" ? (
                  <div className="ctl-table-wrap">
                    <table className="ctl-table">
                      <thead>
                        <tr><th>Active</th><th>Source</th><th>Load</th><th>Target</th></tr>
                      </thead>
                      <tbody>
                        {rows.map((r) => (
                          <tr key={r.id} className={`${current === r.id ? "cur" : ""} ${r.active ? "" : "off"}`}>
                            <td>
                              <label className="switch">
                                <input type="checkbox" checked={r.active} disabled={running}
                                  onChange={(e) => update(r.id, { active: e.target.checked })}
                                  aria-label={`Activate ${r.system}.${r.object}`} />
                                <span />
                              </label>
                            </td>
                            <td className="mono src"><span className="sys">{r.system}</span>{r.object}</td>
                            <td>
                              <select value={r.load} disabled={running}
                                onChange={(e) => update(r.id, { load: e.target.value as LoadType, watermark: e.target.value === "full" ? "-" : r.watermark === "-" ? "updated_at" : r.watermark })}
                                aria-label={`Load type for ${r.object}`}>
                                <option value="incremental">incremental</option>
                                <option value="full">full</option>
                              </select>
                            </td>
                            <td className="mono tgt">gold.{r.target}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <pre className="ctl-json mono">{json}</pre>
                )}

                <div className="ctl-actions">
                  <button className="btn btn-primary" onClick={() => void run()} disabled={running}>
                    <Play size={16} /> {running ? "Running…" : "Run pipeline"}
                  </button>
                  <button className="btn btn-ghost" onClick={addSource} disabled={running || extraIdx >= EXTRA.length}>
                    <Plus size={16} /> Add source
                  </button>
                  <button className="btn btn-ghost" onClick={reset} aria-label="Reset demo"><RotateCcw size={16} /></button>
                </div>
              </div>

              <div className="logs">
                <div className="logs-head mono"><span className={`led ${running ? "on" : ""}`} /> run log</div>
                <div className="logs-box mono" ref={logBox} aria-live="polite">
                  {logs.map((l) => <div key={l.id} className={`ln ${l.tone}`}>{l.text}</div>)}
                </div>
              </div>
            </div>
            <p className="pipe-note">Simulated run with sample config and row counts. It shows the design pattern, not production data.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
