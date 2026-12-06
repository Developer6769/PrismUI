import { useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { Link } from "react-router-dom";
import { components } from "../../data/components";
import { templates } from "../../data/templates";
import { CHANGELOG_URL, REPO_URL } from "../../data/site";
import Brand from "../brand/Brand";
import { container } from "../../classes/container";
import { Eyebrow } from "../ui/Eyebrow";

const linkClass = "inline-flex items-center gap-1 text-sm text-muted transition hover:text-fg";
const technologies = ["React 19", "React DOM 19", "TypeScript 5.7", "Vite 6", "Tailwind CSS 4", "React Router 7", "Framer Motion 12", "Lucide React", "Node.js + npm"];

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <span className="text-xs font-medium uppercase tracking-[.14em] text-muted-2">{title}</span>
      {children}
    </div>
  );
}

export default function Footer() {
  const aboutDialog = useRef<HTMLDialogElement>(null);
  const [sourceStats, setSourceStats] = useState<{ files: number; lines: number } | null>(null);

  async function openAbout() {
    aboutDialog.current?.showModal();
    if (sourceStats) return;
    const { getSourceStats } = await import("../../utils/siteStats");
    setSourceStats(await getSourceStats());
  }

  const stats = [
    { value: sourceStats ? sourceStats.lines.toLocaleString("en-US") : "…", label: `lines across ${sourceStats ? sourceStats.files : "…"} files` },
    { value: components.length, label: "UI components" },
    { value: templates.length, label: "page templates" },
  ];

  return (
    <footer className="mt-24 border-t border-line">
      <div className={`${container} grid gap-12 py-14 md:grid-cols-[1.2fr_2fr]`}>
        <div>
          <Brand />
          <p className="mt-4 max-w-xs text-sm leading-6 text-muted">Thoughtful UI for the things you can’t wait to make.</p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          <FooterColumn title="Explore">
            <Link to="/components" className={linkClass}>Components</Link>
            <Link to="/templates" className={linkClass}>Templates</Link>
            <Link to="/docs" className={linkClass}>Documentation</Link>
          </FooterColumn>
          <FooterColumn title="Resources">
            <a href={REPO_URL} target="_blank" rel="noreferrer" className={linkClass}>GitHub <ArrowUpRight size={12} /></a>
            <Link to="/docs#installation" className={linkClass}>Installation</Link>
            <Link to="/docs#support" className={linkClass}>Support</Link>
          </FooterColumn>
          <FooterColumn title="The studio">
            <a href="mailto:hello@prismui.design" className={linkClass}>Get in touch</a>
            <a href={CHANGELOG_URL} target="_blank" rel="noreferrer" className={linkClass}>Changelog <ArrowUpRight size={12} /></a>
          </FooterColumn>
        </div>
      </div>

      <div className="border-t border-line">
        <div className={`${container} flex flex-col gap-3 py-6 text-xs text-muted-2 sm:flex-row sm:items-center sm:justify-between`}>
          <span>© {new Date().getFullYear()} Prism UI. Made by Aleksandar Ovcharov &amp; Angel Angelov.</span>
          <div className="flex items-center gap-5">
            <button type="button" onClick={() => void openAbout()} className="transition hover:text-fg">About this site</button>
            <span>Designed with intention <span className="text-accent">✳</span></span>
          </div>
        </div>
      </div>

      <dialog
        ref={aboutDialog}
        aria-labelledby="about-site-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl border border-line bg-surface p-0 text-fg shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm"
      >
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <Eyebrow>Behind the scenes</Eyebrow>
              <h2 id="about-site-title" className="mt-2 text-2xl font-medium tracking-tight">About this site</h2>
            </div>
            <button type="button" aria-label="Close dialog" onClick={() => aboutDialog.current?.close()} className="grid size-8 place-items-center rounded-lg text-muted transition hover:bg-surface-3 hover:text-fg">
              <X size={16} />
            </button>
          </div>
          <p className="mt-4 text-sm leading-6 text-muted">
            Prism UI is a thoughtfully crafted library of reusable interface components and ready-to-explore page templates. Made by Aleksandar Ovcharov &amp; Angel Angelov.
          </p>
          <div className="mt-6 grid grid-cols-3 gap-3">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-xl border border-line bg-surface-2 p-3.5">
                <strong className="block text-xl font-medium tracking-tight">{stat.value}</strong>
                <span className="mt-1 block text-xs leading-4 text-muted">{stat.label}</span>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <Eyebrow>Technologies</Eyebrow>
            <ul className="mt-3 flex flex-wrap gap-2">
              {technologies.map((tech) => (
                <li key={tech} className="rounded-full border border-line bg-surface-2 px-3 py-1 text-xs text-muted">{tech}</li>
              ))}
            </ul>
          </div>
        </div>
      </dialog>
    </footer>
  );
}
