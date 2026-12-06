import { DisplayHeading } from "../../components/ui/DisplayHeading";
import { Eyebrow } from "../../components/ui/Eyebrow";

export function DocsIntro() {
  return (
    <>
      <Eyebrow dot>The Prism guide</Eyebrow>
      <DisplayHeading className="mt-4" accent="well documented.">Good things,</DisplayHeading>
      <p className="mt-5 max-w-xl text-lg leading-8 text-muted">A small guide to getting started with Prism. Everything you need to bring thoughtful UI into your next project.</p>
    </>
  );
}
