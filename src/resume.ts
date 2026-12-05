// The resume PDF is bundled into the page, so the site works as a single index.html.
import resumeDataUrl from "./assets/Ruchitha_Reddy_Resume.pdf?inline";

let blobUrl: string | null = null;

export function openResume() {
  if (!blobUrl) {
    const b64 = resumeDataUrl.split(",")[1] ?? "";
    const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
    blobUrl = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
  }
  const a = document.createElement("a");
  a.href = blobUrl;
  a.target = "_blank";
  a.rel = "noopener";
  document.body.appendChild(a);
  a.click();
  a.remove();
}
