import { internalHref } from "@/lib/paths";

const navigation = [
  { label: "项目", href: "/#work" },
  { label: "简历", href: "/resume/" },
  { label: "关于", href: "/#about" },
  { label: "联系", href: "/#contact" },
] as const;

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href={internalHref("/")} aria-label="返回首页">
          <span className="brand-dot" aria-hidden="true" />
          <span>派大星 / 作品集</span>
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
