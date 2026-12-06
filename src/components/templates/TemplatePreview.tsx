import Pricing from "./designs/Pricing";
import { templateComponents } from "./registry";

export default function TemplatePreview({ kind }: { kind: string }) {
  const Template = templateComponents[kind] ?? Pricing;
  return <Template />;
}
