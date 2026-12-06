import { useRef } from "react";
import { container } from "../../classes/container";
import { useSourceStats } from "../../hooks/useSourceStats";
import { AboutDialog } from "./footer/AboutDialog";
import { FooterBottomBar } from "./footer/FooterBottomBar";
import { FooterBrand } from "./footer/FooterBrand";
import { FooterLinks } from "./footer/FooterLinks";

export default function Footer() {
  const aboutDialog = useRef<HTMLDialogElement>(null);
  const { stats, load } = useSourceStats();

  function openAbout() {
    aboutDialog.current?.showModal();
    void load();
  }

  return (
    <footer className="mt-24 border-t border-line">
      <div className={`${container} grid gap-12 py-14 md:grid-cols-[1.2fr_2fr]`}>
        <FooterBrand />
        <FooterLinks />
      </div>
      <FooterBottomBar onAbout={openAbout} />
      <AboutDialog ref={aboutDialog} onClose={() => aboutDialog.current?.close()} sourceStats={stats} />
    </footer>
  );
}
