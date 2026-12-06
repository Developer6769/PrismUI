import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { HeroSection } from "./HeroSection";
import { FeaturedSection } from "./FeaturedSection";
import { CollectionsSection } from "./CollectionsSection";
import { RecentSection } from "./RecentSection";
import { TemplatesBanner } from "./TemplatesBanner";
import { ClosingNote } from "./ClosingNote";

export default function HomePage() {
  useDocumentTitle();

  return (
    <main className="overflow-x-clip">
      <HeroSection />
      <FeaturedSection />
      <CollectionsSection />
      <RecentSection />
      <TemplatesBanner />
      <ClosingNote />
    </main>
  );
}
