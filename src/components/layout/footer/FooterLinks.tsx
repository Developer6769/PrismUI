import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { CHANGELOG_URL, ISSUES_URL, REPO_URL } from "../../../data/site";
import { FooterColumn } from "./FooterColumn";
import { footerLink } from "./footerLink";

export function FooterLinks() {
  return (
    <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
      <FooterColumn title="Explore">
        <Link to="/components" className={footerLink}>Components</Link>
        <Link to="/templates" className={footerLink}>Templates</Link>
        <Link to="/docs" className={footerLink}>Documentation</Link>
      </FooterColumn>
      <FooterColumn title="Resources">
        <a href={REPO_URL} target="_blank" rel="noreferrer" className={footerLink}>GitHub <ArrowUpRight size={12} /></a>
        <Link to="/docs#installation" className={footerLink}>Installation</Link>
        <Link to="/docs#support" className={footerLink}>Support</Link>
      </FooterColumn>
      <FooterColumn title="The studio">
        <a href={ISSUES_URL} target="_blank" rel="noreferrer" className={footerLink}>Get in touch <ArrowUpRight size={12} /></a>
        <a href={CHANGELOG_URL} target="_blank" rel="noreferrer" className={footerLink}>Changelog <ArrowUpRight size={12} /></a>
      </FooterColumn>
    </div>
  );
}
