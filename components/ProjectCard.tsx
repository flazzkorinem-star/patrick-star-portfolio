import type { Project } from "@/content/types";
import { internalHref } from "@/lib/paths";
import { ProjectCover } from "./ProjectCover";

export function ProjectCard({ project, featured }: { project: Project; featured: boolean }) {
  return (
    <article className={`project-card ${featured ? "project-card-featured" : ""}`}>
      <ProjectCover
        slug={project.slug}
        title={project.title}
        order={project.order}
        compact={!featured}
        image={project.gallery[0]}
      />
      <div className="project-card-body">
        <p className="project-meta">{project.category}</p>
        <h3 data-project-title>{project.title}</h3>
        <p className="project-subtitle">{project.subtitle}</p>
        <p>{project.oneLiner}</p>
        {project.projectContext && <p className="team-context">{project.projectContext}</p>}
        <a className="text-link" href={internalHref(`/projects/${project.slug}/`)} aria-label={`查看 ${project.title} 项目详情`}>
          View Case Study <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}
