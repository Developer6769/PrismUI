import { Breadcrumbs } from "../../components/ui/Breadcrumbs";
import { container } from "../../classes/container";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { DocsNav } from "./DocsNav";
import { DocsIntro } from "./DocsIntro";
import { IntroductionSection } from "./IntroductionSection";
import { InstallationSection } from "./InstallationSection";
import { ComponentsSection } from "./ComponentsSection";
import { CustomizationSection } from "./CustomizationSection";
import { AccessibilitySection } from "./AccessibilitySection";
import { SupportSection } from "./SupportSection";
import { DocsFooterCta } from "./DocsFooterCta";

export default function DocsPage() {
  useDocumentTitle("Documentation");

  return (
    <main className={`${container} pb-8`}>
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Documentation" }]} />
      <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[14rem_minmax(0,1fr)]">
        <DocsNav />

        <article>
          <DocsIntro />

          <div className="mt-8">
            <IntroductionSection />
            <InstallationSection />
            <ComponentsSection />
            <CustomizationSection />
            <AccessibilitySection />
            <SupportSection />
            <DocsFooterCta />
          </div>
        </article>
      </div>
    </main>
  );
}
