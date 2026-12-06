import { ArrowUpRight } from "lucide-react";
import { useAuto } from "../context/useAuto";

export function UploadDemo() {
  const [done, setDone] = useAuto((step) => step === 2);
  return (
    <button onClick={() => setDone(!done)} className="grid w-full max-w-xs place-items-center gap-1.5 rounded-xl border border-dashed border-d-line bg-d-bg px-6 py-8 text-center transition hover:border-demo">
      <span className="mb-1 grid size-9 place-items-center rounded-full bg-demo/15 text-demo"><ArrowUpRight size={15} /></span>
      <strong className="text-sm font-medium">{done ? "brand-assets.zip" : "Drop files here"}</strong>
      <small className="text-xs text-d-muted">{done ? "2.4 MB · Ready to upload" : "or click to browse"}</small>
    </button>
  );
}
