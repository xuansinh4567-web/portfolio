import { ArrowUpRight, Github, Globe } from 'lucide-react';
import type { ProjectCopy, ProjectMeta } from '../data/portfolio';
import { ProjectCover } from './ProjectCovers';

interface ProjectCardProps {
  project: ProjectMeta;
  copy: ProjectCopy;
  index: number;
  labels: { caseStudy: string; live: string; featured: string };
  onOpen: () => void;
}

export function ProjectCard({ project, copy, index, labels, onOpen }: ProjectCardProps) {
  const visibleTags = project.stack.slice(0, project.size === 'xl' ? 6 : 4);
  const hiddenCount = project.stack.length - visibleTags.length;

  return (
    <article className={`project-card size-${project.size} reveal`} data-reveal aria-labelledby={`p-${project.slug}`}>
      <button
        type="button"
        className="pc-cover"
        onClick={onOpen}
        aria-label={`${labels.caseStudy}: ${project.title}`}
      >
        <ProjectCover project={project} />
        {project.size === 'xl' && <span className="pc-badge">{labels.featured}</span>}
      </button>

      <div className="pc-body">
        <div className="pc-top">
          <span className="pc-num">{String(index + 1).padStart(2, '0')}</span>
          <span className="pc-context">{copy.context}</span>
        </div>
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
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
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
              className="btn btn-outline btn-sm"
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
