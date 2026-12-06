import { DocsSection } from "./DocsSection";
import { swatches } from "./swatches";

export function CustomizationSection() {
  return (
      <DocsSection id="customization" step="04 — Your kind of color" title="It should feel like you.">
        <p>Our examples use a quiet, neutral palette as a starting point. Adjust the accent color and corner radius right in each preview. Use them as inspiration for the design tokens in your own project.</p>
        <div className="flex items-center gap-2">
          {swatches.map((color) => <i key={color} style={{ background: color }} className="size-6 rounded-full" />)}
          <span className="ml-2 text-sm text-muted">Thoughtful colors, happy details.</span>
        </div>
      </DocsSection>
  );
}
