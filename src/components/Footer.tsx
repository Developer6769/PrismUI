import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { components, templates } from "../data/components";
import { CHANGELOG_URL, REPO_URL } from "../data/site";

export default function Footer() {
  const aboutDialog = useRef<HTMLDialogElement>(null);
  const [sourceStats, setSourceStats] = useState<{ files: number; lines: number } | null>(null);

  async function openAbout() {
    aboutDialog.current?.showModal();
    if (sourceStats) return;
    const { getSourceStats } = await import("../utils/siteStats");
    setSourceStats(await getSourceStats());
  }

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-block"><Link to="/" className="brand"><span className="brand-mark"><i /><i /><i /><i /></span><span>Prism<span className="brand-reg">®</span></span></Link><p>Thoughtful UI for the things<br />you can’t wait to make.</p></div>
        <div className="footer-links"><div><span>EXPLORE</span><Link to="/components">Components</Link><Link to="/templates">Templates</Link><Link to="/docs">Documentation</Link></div><div><span>RESOURCES</span><a href={REPO_URL} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={12} /></a><Link to="/docs#installation">Installation</Link><Link to="/docs#support">Support</Link></div><div><span>THE STUDIO</span><a href="mailto:hello@prismui.design">Get in touch</a><a href={CHANGELOG_URL} target="_blank" rel="noreferrer">Changelog</a></div></div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Prism UI. Made by Angel Angelov.</span>
        <div className="footer-bottom-meta">
          <button type="button" onClick={() => void openAbout()}>About this site</button>
          <span>Designed with intention <span className="footer-spark">✳</span></span>
        </div>
      </div>
      <dialog
        className="about-dialog"
        ref={aboutDialog}
        aria-labelledby="about-site-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="about-dialog-heading">
          <div>
            <span className="eyebrow">BEHIND THE SCENES</span>
            <h2 id="about-site-title">About this site</h2>
          </div>
          <button type="button" className="about-dialog-close" aria-label="Close dialog" onClick={() => aboutDialog.current?.close()}>×</button>
        </div>
        <p className="about-dialog-description">
          Prism UI is a thoughtfully crafted library of reusable interface components and ready-to-explore page templates.
          Made by Angel Angelov.
        </p>
        <div className="about-site-stats">
          <div><strong>{sourceStats ? sourceStats.lines.toLocaleString("en-US") : "…"}</strong><span>lines across {sourceStats ? sourceStats.files : "…"} files</span></div>
          <div><strong>{components.length}</strong><span>UI components</span></div>
          <div><strong>{templates.length}</strong><span>page templates</span></div>
        </div>
        <div className="about-technologies">
          <span className="eyebrow">TECHNOLOGIES</span>
          <ul>
            <li>React 19</li>
            <li>React DOM 19</li>
            <li>TypeScript 5.7</li>
            <li>Vite 6</li>
            <li>Tailwind CSS 4</li>
            <li>React Router 7</li>
            <li>Framer Motion 12</li>
            <li>Lucide React</li>
            <li>Node.js + npm</li>
          </ul>
        </div>
      </dialog>
    </footer>
  );
}
