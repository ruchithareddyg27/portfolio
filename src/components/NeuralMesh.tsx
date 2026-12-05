import { useEffect, useRef } from "react";

/**
 * A neural-network-shaped map of a real data platform.
 * Columns are pipeline layers (sources -> ingest -> process -> store -> serve),
 * nodes are the services Ruchitha works with, and packets of data travel
 * left to right, turning from raw amber into clean mint as they are processed.
 * Hovering a node lights up its connections.
 */
const LAYERS: { title: string; nodes: string[] }[] = [
  { title: "Sources", nodes: ["Oracle", "SQL Server", "REST APIs", "Files"] },
  { title: "Ingest", nodes: ["Data Factory", "AWS Glue", "Lambda"] },
  { title: "Process", nodes: ["Databricks", "PySpark", "EMR"] },
  { title: "Store", nodes: ["ADLS Gen2", "Delta Lake", "Amazon S3"] },
  { title: "Serve", nodes: ["Synapse", "Redshift", "Power BI"] },
];
const AZURE = new Set(["Data Factory", "Databricks", "ADLS Gen2", "Delta Lake", "Synapse", "Power BI"]);

type Node = { x: number; y: number; label: string; layer: number; heat: number; azure: boolean };
type Packet = { path: Node[]; seg: number; t: number; speed: number };

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const AMBER: [number, number, number] = [255, 181, 71];
const MINT: [number, number, number] = [52, 224, 161];
const mix = (k: number) => AMBER.map((v, i) => Math.round(lerp(v, MINT[i], k)));

export default function NeuralMesh() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0, H = 0, raf = 0, last = 0, spawn = 0;
    let nodes: Node[][] = [];
    let packets: Packet[] = [];
    const mouse = { x: -1e4, y: -1e4 };
    let hover: Node | null = null;

    const layout = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const padX = W < 520 ? 34 : 56, top = W < 520 ? 44 : 58, bottom = 30;
      nodes = LAYERS.map((L, li) =>
        L.nodes.map((label, ni) => ({
          x: padX + (li * (W - padX * 2)) / (LAYERS.length - 1),
          y: top + ((ni + 0.5) * (H - top - bottom)) / L.nodes.length,
          label, layer: li, heat: 0, azure: AZURE.has(label),
        })),
      );
    };

    const newPacket = (): Packet => ({
      path: nodes.map((col) => col[Math.floor(Math.random() * col.length)]),
      seg: 0, t: 0, speed: 0.55 + Math.random() * 0.5,
    });

    const draw = (dt: number) => {
      ctx.clearRect(0, 0, W, H);
      const small = W < 520;

      // hover detection
      hover = null;
      for (const col of nodes) for (const n of col) {
        if (Math.hypot(n.x - mouse.x, n.y - mouse.y) < 26) hover = n;
      }

      // layer captions
      ctx.font = `500 ${small ? 10 : 12}px "Space Grotesk", system-ui, sans-serif`;
      ctx.textAlign = "center";
      ctx.fillStyle = "rgba(147,163,189,0.75)";
      nodes.forEach((col, i) => ctx.fillText(LAYERS[i].title, col[0].x, small ? 22 : 28));

      // edges
      for (let li = 0; li < nodes.length - 1; li++) {
        for (const a of nodes[li]) for (const b of nodes[li + 1]) {
          const lit = hover && (hover === a || hover === b);
          ctx.strokeStyle = lit ? "rgba(120,176,255,0.55)" : "rgba(120,150,200,0.11)";
          ctx.lineWidth = lit ? 1.4 : 1;
          ctx.beginPath();
          const mx = (a.x + b.x) / 2;
          ctx.moveTo(a.x, a.y);
          ctx.bezierCurveTo(mx, a.y, mx, b.y, b.x, b.y);
          ctx.stroke();
        }
      }

      // packets
      if (!reduce) {
        spawn += dt;
        if (spawn > 0.16 && packets.length < 46) { packets.push(newPacket()); spawn = 0; }
      }
      packets = packets.filter((p) => p.seg < p.path.length - 1);
      for (const p of packets) {
        p.t += dt * p.speed;
        if (p.t >= 1) {
          p.t = 0; p.seg++;
          if (p.seg < p.path.length) p.path[p.seg].heat = 1;
          if (p.seg >= p.path.length - 1) continue;
        }
        const a = p.path[p.seg], b = p.path[p.seg + 1];
        const mx = (a.x + b.x) / 2, k = p.t, u = 1 - k;
        const x = u * u * u * a.x + 3 * u * u * k * mx + 3 * u * k * k * mx + k * k * k * b.x;
        const y = u * u * u * a.y + 3 * u * u * k * a.y + 3 * u * k * k * b.y + k * k * k * b.y;
        const c = mix((p.seg + p.t) / (p.path.length - 1));
        ctx.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},0.95)`;
        ctx.shadowColor = `rgb(${c[0]},${c[1]},${c[2]})`;
        ctx.shadowBlur = 10;
        ctx.beginPath(); ctx.arc(x, y, 2.4, 0, Math.PI * 2); ctx.fill();
        ctx.shadowBlur = 0;
      }

      // nodes + labels
      ctx.font = `500 ${small ? 10 : 12.5}px "Space Grotesk", system-ui, sans-serif`;
      for (const col of nodes) for (const n of col) {
        n.heat = Math.max(0, n.heat - dt * 1.6);
        const r = (small ? 5 : 6.5) + n.heat * 2.5 + (hover === n ? 2 : 0);
        const base = n.azure ? "59,140,255" : "160,180,210";
        ctx.fillStyle = "#0b1120";
        ctx.beginPath(); ctx.arc(n.x, n.y, r + 4, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = `rgba(${base},${0.5 + n.heat * 0.5})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.fillStyle = `rgba(${base},${0.75 + n.heat * 0.25})`;
        ctx.beginPath(); ctx.arc(n.x, n.y, r * 0.55, 0, Math.PI * 2); ctx.fill();

        const first = n.layer === 0, lastL = n.layer === LAYERS.length - 1;
        ctx.textAlign = first ? "left" : lastL ? "right" : "center";
        const lx = first ? n.x - 14 : lastL ? n.x + 14 : n.x;
        ctx.fillStyle = hover === n ? "#e8eef8" : "rgba(200,212,232,0.82)";
        ctx.fillText(n.label, lx, n.y + r + (small ? 15 : 19));
      }
    };

    const loop = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000 || 0.016);
      last = t;
      draw(dt);
      raf = requestAnimationFrame(loop);
    };

    const ro = new ResizeObserver(() => { layout(); if (reduce) draw(0); });
    ro.observe(canvas);
    layout();
    if (reduce) draw(0); else raf = requestAnimationFrame(loop);

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
      if (reduce) draw(0);
    };
    const onLeave = () => { mouse.x = mouse.y = -1e4; if (reduce) draw(0); };
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf); ro.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="mesh-canvas"
      role="img"
      aria-label="Diagram of the data platform: sources flow through ingestion, processing, storage, and serving layers on Azure and AWS."
    />
  );
}
