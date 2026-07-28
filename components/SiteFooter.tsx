import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p>{site.footerNote}</p>
        <p className="footer-index">SEA NOTE / 4387</p>
      </div>
    </footer>
  );
}
