import Image from "next/image";
import { StarfishMark } from "./StarfishMark";

type ProjectCoverProps = {
  slug: string;
  title: string;
  order: number;
  compact?: boolean;
  image?: string;
};

export function ProjectCover({ slug, title, order, compact = false, image = "" }: ProjectCoverProps) {
  return (
    <div className={`project-cover cover-${slug} ${compact ? "cover-compact" : ""}`} aria-hidden="true">
      {image && <Image className="cover-image" src={image} alt="" fill sizes="(max-width: 620px) 100vw, 50vw" unoptimized />}
      <div className="cover-grid" />
      <span className="cover-number">0{order}</span>
      <span className="cover-label">CASE FILE</span>
      <StarfishMark className="cover-starfish" />
      <div className="cover-title">{title}</div>
      <span className="cover-stamp">FIELD NOTES</span>
    </div>
  );
}
