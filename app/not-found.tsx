import Link from "next/link";
import { StarfishMark } from "@/components/StarfishMark";

export default function NotFound() {
  return (
    <main id="main-content" className="not-found">
      <StarfishMark className="not-found-mark" labelled />
      <p className="eyebrow">404 / LOST AT SEA</p>
      <h1>这页沉到海底了。</h1>
      <p>你要找的内容不在当前档案里。</p>
      <Link className="button button-primary" href="/">返回首页</Link>
    </main>
  );
}
