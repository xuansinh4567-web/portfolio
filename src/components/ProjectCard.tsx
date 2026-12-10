import type { CSSProperties, MouseEvent } from 'react';
import { ArrowUpRight, Github, Globe } from 'lucide-react';
import type { ProjectCopy, ProjectMeta } from '../data/portfolio';
import { ProjectCover } from './ProjectCovers';

interface ProjectCardProps {
  project: ProjectMeta;
  copy: ProjectCopy;
  labels: { caseStudy: string; live: string; featured: string };
  onOpen: () => void;
}

export function trackSpotlight(e: MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
}

export function ProjectCard({ project, copy, labels, onOpen }: ProjectCardProps) {
  const visibleTags = project.stack.slice(0, project.size === 'xl' ? 6 : 4);
  const hiddenCount = project.stack.length - visibleTags.length;

  return (
    <article
      className={`card spotlight project-card size-${project.size} reveal`}
      data-reveal
      style={{ '--accent-p': project.accent } as CSSProperties}
      onMouseMove={trackSpotlight}
      aria-labelledby={`p-${project.slug}`}
    >
      <button
        type="button"
        className="pc-cover"
        onClick={onOpen}
        aria-label={`${labels.caseStudy}: ${project.title}`}
      >
        <ProjectCover project={project} />
        {project.size === 'xl' && <span className="pc-badge">★ {labels.featured}</span>}
      </button>

      <div className="pc-body">
        <div className="pc-context">{copy.context}</div>
        <h3 id={`p-${project.slug}`} className="pc-title">
          {project.title}
        </h3>
        <p className="pc-tagline">{copy.tagline}</p>
        <p className="pc-summary">{copy.summary}</p>

        {project.size === 'xl' && (
          <div className="pc-metrics">
            {copy.metrics.map((m) => (
              <div key={m.label}>
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
        )}

        <ul className="tags" aria-label="Tech stack">
          {visibleTags.map((t) => (
            <li key={t}>{t}</li>
          ))}
          {hiddenCount > 0 && <li className="more">+{hiddenCount}</li>}
        </ul>

        <div className="pc-actions">
          <button type="button" className="btn btn-primary btn-sm" onClick={onOpen}>
            {labels.caseStudy}
            <ArrowUpRight size={15} />
          </button>
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">
              <Globe size={15} />
              {labels.live}
            </a>
          )}
          {project.repos.map((r) => (
            <a
              key={r.url}
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost btn-sm"
              aria-label={`${project.title} ${r.label} repository`}
            >
              <Github size={15} />
              {r.label}
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
