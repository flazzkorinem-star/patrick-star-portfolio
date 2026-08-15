import type { Metadata } from "next";
import { StarfishMark } from "@/components/StarfishMark";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { resume } from "@/content/resume";
import type { ResumeEntry } from "@/content/types";
import { internalHref } from "@/lib/paths";

export const metadata: Metadata = { title: "Resume", description: `${profile.name} 的正式简历` };

function EntryList({ entries }: { entries: ResumeEntry[] }) {
  return (
    <div className="resume-entry-list">
      {entries.map((entry) => (
        <article className="resume-entry" key={`${entry.organization}-${entry.title}`}>
          <div className="resume-entry-heading">
            <div><h3>{entry.title}</h3><p>{entry.organization}</p></div>
            <p>{[entry.startDate, entry.endDate].filter(Boolean).join(" — ")}</p>
          </div>
          {entry.location && <p className="resume-location">{entry.location}</p>}
          {entry.highlights.length > 0 && <ul>{entry.highlights.map((item) => <li key={item}>{item}</li>)}</ul>}
        </article>
      ))}
    </div>
  );
}

function ResumeSection({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="resume-section"><h2>{title}</h2>{children}</section>;
}

export default function ResumePage() {
  const selectedProjects = resume.selectedProjectSlugs
    .map((slug) => projects.find((project) => project.slug === slug && project.published))
    .filter((project): project is NonNullable<typeof project> => Boolean(project));
  const links = [profile.linkedin, profile.github].filter(Boolean);

  return (
    <main id="main-content" className="resume-shell">
      <div className="resume-actions">
        <a href={internalHref("/")}>← Back to portfolio</a>
        {profile.resumeDownloadEnabled && profile.resumePdfPath && (
          <a className="button button-primary" href={profile.resumePdfPath} download>Download PDF</a>
        )}
      </div>
      <article className="resume-paper">
        <header className="resume-header">
          <div>
            <p className="eyebrow">RESUME / CURRICULUM VITAE</p>
            <h1>{profile.name}</h1>
            <p className="resume-role">{profile.role}</p>
            <p className="resume-headline">{profile.headline}</p>
          </div>
          <StarfishMark className="resume-mark" />
        </header>

        <div className="resume-contact-line">
          {profile.location && <span>{profile.location}</span>}
          {profile.email && <a href={`mailto:${profile.email}`}>{profile.email}</a>}
          {profile.phone && <a href={`tel:${profile.phone}`}>{profile.phone}</a>}
          {links.map((link) => <a href={link} key={link}>{link.replace(/^https?:\/\//, "")}</a>)}
        </div>

        {resume.summary && <ResumeSection title="Professional Summary"><p>{resume.summary}</p></ResumeSection>}
        {resume.experience.length > 0 && <ResumeSection title="Experience"><EntryList entries={resume.experience} /></ResumeSection>}
        {resume.education.length > 0 && <ResumeSection title="Education"><EntryList entries={resume.education} /></ResumeSection>}
        {selectedProjects.length > 0 && (
          <ResumeSection title="Selected Projects">
            <div className="resume-projects">
              {selectedProjects.map((project) => (
                <article key={project.slug}>
                  <div><h3>{project.title}</h3><span>{project.category}</span></div>
                  <p>{project.oneLiner}</p>
                </article>
              ))}
            </div>
          </ResumeSection>
        )}
        {resume.skills.length > 0 && <ResumeSection title="Skills"><p>{resume.skills.join(" · ")}</p></ResumeSection>}
        {resume.tools.length > 0 && <ResumeSection title="Tools"><p>{resume.tools.join(" · ")}</p></ResumeSection>}
        {resume.certifications.length > 0 && <ResumeSection title="Certifications"><ul>{resume.certifications.map((item) => <li key={item}>{item}</li>)}</ul></ResumeSection>}
        {resume.awards.length > 0 && <ResumeSection title="Awards"><ul>{resume.awards.map((item) => <li key={item}>{item}</li>)}</ul></ResumeSection>}
        {resume.languages.length > 0 && <ResumeSection title="Languages"><p>{resume.languages.join(" · ")}</p></ResumeSection>}

        <footer className="resume-footer">
          <span>Contact</span>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </footer>
      </article>
    </main>
  );
}
