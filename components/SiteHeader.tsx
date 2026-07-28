import { internalHref } from "@/lib/paths";

const navigation = [
  { label: "Work", href: "/#work" },
  { label: "Resume", href: "/resume/" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const;

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href={internalHref("/")} aria-label="返回首页">
          <span className="brand-dot" aria-hidden="true" />
          <span>PS / PORTFOLIO</span>
        </a>
        <nav aria-label="主导航">
          <ul className="nav-list">
            {navigation.map((item) => (
              <li key={item.label}>
                <a href={internalHref(item.href)}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
