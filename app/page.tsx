import { ProjectCard } from "@/components/ProjectCard";
import { StarfishMark } from "@/components/StarfishMark";
import { profile } from "@/content/profile";
import { publishedProjects } from "@/content/projects";
import { site } from "@/content/site";
import { internalHref } from "@/lib/paths";

export default function HomePage() {
  const contactLinks = [
    profile.email ? { label: "邮箱", href: `mailto:${profile.email}` } : null,
    profile.phone ? { label: "电话", href: `tel:${profile.phone}` } : null,
    profile.linkedin ? { label: "LinkedIn", href: profile.linkedin } : null,
    profile.github ? { label: "GitHub", href: profile.github } : null,
    ...profile.otherLinks.filter((link) => link.url).map((link) => ({ label: link.label, href: link.url })),
  ].filter((link): link is { label: string; href: string } => Boolean(link));

  return (
    <main id="main-content">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="preview-badge">内容完善中</p>
          <p className="eyebrow">PORTFOLIO / AI PRODUCT / 2026</p>
          <h1 id="hero-title">{profile.name}</h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-headline">{profile.headline}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">View Selected Work</a>
            <a className="button button-secondary" href={internalHref("/resume/")}>Resume</a>
            <a className="button button-ghost" href="#contact">Contact</a>
          </div>
          <p className="hero-note">Open to building AI products that make complex systems easier to understand and use.</p>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <span className="bubble bubble-one" />
          <span className="bubble bubble-two" />
          <span className="bubble bubble-three" />
          <div className="specimen-tag">SPECIMEN · P/01</div>
          <div className="rock-shape" />
          <StarfishMark className="hero-starfish" />
          <p className="visual-caption">A curious product builder<br />from somewhere under the sea.</p>
        </div>
      </section>

      <section className="section work-section" id="work" aria-labelledby="work-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{site.projectEyebrow}</p>
            <h2 id="work-title">Selected Work</h2>
          </div>
          <p>Four products across AI learning, agents, interactive storytelling, and financial risk.</p>
        </div>
        <div className="project-grid">
          {publishedProjects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} featured={index < 2} />
          ))}
        </div>
      </section>

      <section className="section about-section" id="about" aria-labelledby="about-title">
        <div className="section-index" aria-hidden="true">A</div>
        <div className="about-heading">
          <p className="eyebrow">ABOUT / WORKING STYLE</p>
          <h2 id="about-title">About</h2>
          <p className="about-note">“{site.aboutNote}”</p>
        </div>
        <div className="about-copy">
          {profile.shortBio && <p className="about-lead">{profile.shortBio}</p>}
          {profile.about.filter(Boolean).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {(profile.location || profile.availability) && (
            <dl className="profile-facts">
              {profile.location && <div><dt>Location</dt><dd>{profile.location}</dd></div>}
              {profile.availability && <div><dt>Status</dt><dd>{profile.availability}</dd></div>}
            </dl>
          )}
        </div>
      </section>

      <section className="section contact-section" id="contact" aria-labelledby="contact-title">
        <div>
          <p className="eyebrow">CONTACT / SAY HELLO</p>
          <h2 id="contact-title">Let&apos;s build something useful.</h2>
        </div>
        <div className="contact-panel">
          <p>Interested in AI products, product systems, and creative technology.</p>
          <ul className="contact-links">
            {contactLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href}>{link.label}<span aria-hidden="true">↗</span></a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
