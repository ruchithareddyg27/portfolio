import { useCallback, useEffect, useState } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import PipelineDemo from "./components/PipelineDemo";
import CommandPalette from "./components/CommandPalette";
import { CloudStack, Experience, Work, Education, Contact } from "./components/Sections";

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setPaletteOpen((o) => !o); }
      else if (e.key === "/" && !(e.target instanceof HTMLInputElement) && !(e.target instanceof HTMLSelectElement)) { e.preventDefault(); setPaletteOpen(true); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2200);
  }, []);

  const openPalette = () => setPaletteOpen(true);

  return (
    <>
      <a href="#pipeline" className="skip">Skip to content</a>
      <Nav onOpenPalette={openPalette} />
      <main>
        <Hero onOpenPalette={openPalette} />
        <PipelineDemo />
        <CloudStack />
        <Experience />
        <Work />
        <Education />
        <Contact onToast={showToast} />
      </main>
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} onToast={showToast} />
      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  );
}
