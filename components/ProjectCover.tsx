import { StarfishMark } from "./StarfishMark";

type ProjectCoverProps = {
  slug: string;
  title: string;
  order: number;
  compact?: boolean;
};

export function ProjectCover({ slug, title, order, compact = false }: ProjectCoverProps) {
  return (
    <div className={`project-cover cover-${slug} ${compact ? "cover-compact" : ""}`} aria-hidden="true">
      <div className="cover-grid" />
      <span className="cover-number">0{order}</span>
      <span className="cover-label">CASE FILE</span>
      <StarfishMark className="cover-starfish" />
      <div className="cover-title">{title}</div>
      <span className="cover-stamp">FIELD NOTES</span>
    </div>
  );
}
