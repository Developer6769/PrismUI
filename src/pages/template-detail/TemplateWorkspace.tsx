import { useState } from "react";

import type { Template } from "../../types/Template";
import CodeBlock from "../../components/code/CodeBlock";
import { Workbench } from "../../components/workbench/Workbench";
import { type Viewport } from "../../components/workbench/Viewport";
import { type WorkbenchTab } from "../../components/workbench/WorkbenchTab";
import { container } from "../../classes/container";
import { useCopyToClipboard } from "../../hooks/useCopyToClipboard";
import { getTemplateCode } from "../../utils/templateCode";

import { TemplateHeader } from "./TemplateHeader";
import { TemplatePreviewCanvas } from "./TemplatePreviewCanvas";
import { TemplateRemixNote } from "./TemplateRemixNote";

export function TemplateWorkspace({ template }: { template: Template }) {
  const [tab, setTab] = useState<WorkbenchTab>("preview");
  const [viewport, setViewport] = useState<Viewport>(() =>
    typeof window !== "undefined" && window.matchMedia("(max-width: 600px)").matches ? "mobile" : "desktop",
  );
  const { copied, copy } = useCopyToClipboard();
  const code = getTemplateCode(template);

  return (
    <main className={`${container} pb-8`}>
      <TemplateHeader template={template} />

      <Workbench tab={tab} onTab={setTab} viewport={viewport} onViewport={setViewport} copied={copied} onCopy={() => void copy(code)}>
        {tab === "preview" ? (
          <TemplatePreviewCanvas template={template} viewport={viewport} />
        ) : <CodeBlock code={code} filename={`${template.slug}.tsx`} />}
      </Workbench>

      <TemplateRemixNote template={template} />
    </main>
  );
}
