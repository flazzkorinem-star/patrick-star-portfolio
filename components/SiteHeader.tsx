import Link from "next/link";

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
        <Link className="brand" href="/" aria-label="返回首页">
          <span className="brand-dot" aria-hidden="true" />
          <span>PS / PORTFOLIO</span>
        </Link>
        <nav aria-label="主导航">
          <ul className="nav-list">
            {navigation.map((item) => (
              <li key={item.label}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
