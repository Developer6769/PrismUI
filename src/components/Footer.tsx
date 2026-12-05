import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-block"><Link to="/" className="brand"><span className="brand-mark"><i /><i /><i /><i /></span><span>prism<span className="brand-reg">®</span></span></Link><p>Thoughtful UI for the things<br />you can’t wait to make.</p></div>
        <div className="footer-links"><div><span>EXPLORE</span><Link to="/components">Components</Link><Link to="/templates">Templates</Link><Link to="/docs">Documentation</Link></div><div><span>RESOURCES</span><a href="https://github.com" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={12} /></a><Link to="/docs#installation">Installation</Link><Link to="/docs#support">Support</Link></div><div><span>THE STUDIO</span><a href="mailto:hello@prismui.design">Get in touch</a><a href="https://github.com" target="_blank" rel="noreferrer">Changelog</a></div></div>
      </div>
      <div className="footer-bottom"><span>© 2025 Prism UI. Made for makers.</span><span>Designed with intention <span className="footer-spark">✳</span></span></div>
    </footer>
  );
}
