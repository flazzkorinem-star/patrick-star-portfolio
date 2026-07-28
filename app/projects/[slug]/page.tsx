import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ProjectCover } from "@/components/ProjectCover";
import { projects, publishedProjects } from "@/content/projects";
import { internalHref } from "@/lib/paths";

export const dynamicParams = false;

export function generateStaticParams() {
  return publishedProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug && item.published);
  return project ? { title: project.title, description: project.oneLiner } : {};
}

function TextSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="case-section">
      <p className="case-section-label">{title}</p>
      <div className="case-section-content">{children}</div>
    </section>
  );
}

function ListSection({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <TextSection title={title}>
      <ul className="feature-list">
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </TextSection>
  );
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug && item.published);
  if (!project) notFound();

  const index = publishedProjects.findIndex((item) => item.slug === project.slug);
  const previous = publishedProjects[index - 1];
  const next = publishedProjects[index + 1];

  return (
    <main id="main-content" className="case-page">
      <div className="case-breadcrumb">
        <a href={internalHref("/#work")}>← All Work</a>
        <span>CASE 0{project.order} / 04</span>
      </div>
      <header className="case-hero">
        <div className="case-title-block">
          <p className="project-meta">{project.category}</p>
          <h1>{project.title}</h1>
          <p className="case-subtitle">{project.subtitle}</p>
          <p className="case-oneliner">{project.oneLiner}</p>
          {project.date && <p className="case-date">{project.date}</p>}
        </div>
        <ProjectCover slug={project.slug} title={project.title} order={project.order} image={project.gallery[0]} />
      </header>

      <div className="case-summary">
        <p>{project.summary}</p>
      </div>

      <div className="case-content">
        {project.projectContext && (
          <aside className="project-context" aria-label="项目背景">
            <span>TEAM CONTEXT</span>
            <strong>{project.projectContext}</strong>
          </aside>
        )}
        {project.problem && <TextSection title="Problem"><p>{project.problem}</p></TextSection>}
        {project.concept && <TextSection title={project.conceptLabel}><p>{project.concept}</p></TextSection>}
        <ListSection title={project.featuresLabel} items={project.features} />
        <ListSection title="Technical Context" items={project.technicalContext} />
        {project.visualDirection && <TextSection title="Visual Direction"><p>{project.visualDirection}</p></TextSection>}
        {project.background && <TextSection title="Background"><p>{project.background}</p></TextSection>}
        {project.role && <TextSection title="My Role"><p>{project.role}</p></TextSection>}
        <ListSection title="My Contributions" items={project.contributions} />
        <ListSection title="Key Decisions" items={project.keyDecisions} />
        <ListSection title="Trade-offs" items={project.tradeoffs} />
        {project.process && <TextSection title="Process"><p>{project.process}</p></TextSection>}
        {project.outcome && <TextSection title="Outcome"><p>{project.outcome}</p></TextSection>}
        <ListSection title="Metrics" items={project.metrics} />
        <ListSection title="Limitations" items={project.limitations} />
        <ListSection title="Learnings" items={project.learnings} />
        {(project.links.demo || project.links.github || project.links.article) && (
          <TextSection title="Links">
            <div className="case-links">
              {project.links.demo && <a href={project.links.demo}>Live Demo</a>}
              {project.links.github && <a href={project.links.github}>GitHub</a>}
              {project.links.article && <a href={project.links.article}>Article</a>}
            </div>
          </TextSection>
        )}
        {project.gallery.length > 0 && (
          <TextSection title="Gallery">
            <div className="gallery-grid">
              {project.gallery.map((image) => (
                <Image key={image} src={image} alt="" width={1200} height={800} unoptimized />
              ))}
            </div>
          </TextSection>
        )}
      </div>

      <nav className="case-pagination" aria-label="项目翻页">
        {previous ? <a href={internalHref(`/projects/${previous.slug}/`)}>← {previous.title}</a> : <span />}
        {next ? <a href={internalHref(`/projects/${next.slug}/`)}>{next.title} →</a> : <a href={internalHref("/#work")}>Back to Work ↑</a>}
      </nav>
    </main>
  );
}
