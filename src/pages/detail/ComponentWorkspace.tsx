import { useState } from "react";

import { accents } from "../../data/accents";
import type { LibraryComponent } from "../../types/LibraryComponent";
import CodeBlock from "../../components/code/CodeBlock";
import { Workbench } from "../../components/workbench/Workbench";
import { type Viewport } from "../../components/workbench/Viewport";
import { type WorkbenchTab } from "../../components/workbench/WorkbenchTab";
import { container } from "../../classes/container";
import { useCopyToClipboard } from "../../hooks/useCopyToClipboard";
import { getComponentCode } from "../../utils/componentCode";

import { DetailHeader } from "./DetailHeader";
import { PreviewCanvas } from "./PreviewCanvas";
import { CustomizePanel } from "./CustomizePanel";
import { DesignNote } from "./DesignNote";
import { RelatedComponents } from "./RelatedComponents";

export function ComponentWorkspace({ component }: { component: LibraryComponent }) {
  const { copied, copy } = useCopyToClipboard();
  const [tab, setTab] = useState<WorkbenchTab>("preview");
  const [viewport, setViewport] = useState<Viewport>("desktop");
  const [light, setLight] = useState(false);
  const [accent, setAccent] = useState(accents[0].value);
  const [radius, setRadius] = useState(12);
  const [variation, setVariation] = useState("Default");
  const code = getComponentCode(component);

  return (
    <main className={`${container} pb-8`}>
      <DetailHeader component={component} />

      <Workbench tab={tab} onTab={setTab} viewport={viewport} onViewport={setViewport} copied={copied} onCopy={() => void copy(code)}>
        {tab === "preview" ? (
          <PreviewCanvas component={component} viewport={viewport} light={light} accent={accent} radius={radius} variation={variation} />
        ) : <CodeBlock code={code} filename="component.tsx" />}
      </Workbench>

      <section className="mt-12 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
        <CustomizePanel light={light} onLight={setLight} accent={accent} onAccent={setAccent} radius={radius} onRadius={setRadius} variation={variation} onVariation={setVariation} />
        <DesignNote component={component} />
      </section>

      <RelatedComponents component={component} />
    </main>
  );
}
