import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Github, Globe, X } from 'lucide-react';
import type { CSSProperties } from 'react';
import type { PortfolioContent, ProjectCopy, ProjectMeta } from '../data/portfolio';
import { RadarCover } from './ProjectCovers';

interface ProjectModalProps {
  project: ProjectMeta;
  copy: ProjectCopy;
  labels: PortfolioContent['work'];
  onClose: () => void;
}

export function ProjectModal({ project, copy, labels, onClose }: ProjectModalProps) {
  const [idx, setIdx] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const shots = project.gallery;
  const shot = shots[idx];

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (shots.length > 1 && e.key === 'ArrowRight') setIdx((i) => (i + 1) % shots.length);
      if (shots.length > 1 && e.key === 'ArrowLeft') setIdx((i) => (i - 1 + shots.length) % shots.length);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose, shots.length]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        style={{ '--accent-p': project.accent } as CSSProperties}
        onClick={(e) => e.stopPropagation()}
      >
        <button ref={closeRef} type="button" className="icon-btn modal-close" onClick={onClose} aria-label={labels.close}>
          <X size={18} />
        </button>

        <header className="modal-head">
          <div className="pc-context">
            {copy.context} · {project.year}
          </div>
          <h2 id="modal-title" className="modal-title">
            {project.title}
          </h2>
          <p className="modal-tagline">{copy.tagline}</p>
          <div className="modal-role">{copy.role}</div>
          <div className="pc-actions">
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                <Globe size={15} />
                {labels.live}
              </a>
            )}
            {project.repos.map((r) => (
              <a key={r.url} href={r.url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">
                <Github size={15} />
                {r.label}
              </a>
            ))}
          </div>
        </header>

        {shot ? (
          <figure className="viewer">
            <div className={`viewer-frame ${shot.portrait ? 'is-portrait' : ''}`}>
              <img src={shot.src} alt={copy.captions[idx] ?? project.title} />
              {shots.length > 1 && (
                <>
                  <button
                    type="button"
                    className="viewer-nav prev"
                    aria-label="Previous screenshot"
                    onClick={() => setIdx((i) => (i - 1 + shots.length) % shots.length)}
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    className="viewer-nav next"
                    aria-label="Next screenshot"
                    onClick={() => setIdx((i) => (i + 1) % shots.length)}
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
            </div>
            {copy.captions[idx] && <figcaption>{copy.captions[idx]}</figcaption>}
            {shots.length > 1 && (
              <div className="thumbs" role="tablist" aria-label={labels.galleryLabel}>
                {shots.map((s, i) => (
                  <button
                    key={s.src}
                    type="button"
                    role="tab"
                    aria-selected={i === idx}
                    className={`thumb ${i === idx ? 'is-active' : ''}`}
                    onClick={() => setIdx(i)}
                  >
                    <img src={s.src} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </figure>
        ) : (
          project.cover === 'radar' && (
            <div className="viewer">
              <div className="viewer-frame">
                <RadarCover large />
              </div>
            </div>
          )
        )}

        <div className="modal-metrics">
          {copy.metrics.map((m) => (
            <div key={m.label} className="metric">
              <strong>{m.value}</strong>
              <span>{m.label}</span>
            </div>
          ))}
        </div>

        <p className="modal-summary">{copy.summary}</p>

        <div className="story-grid">
          {copy.story.map((block, i) => (
            <section key={block.heading} className="story">
              <div className="story-num">0{i + 1}</div>
              <h3>{block.heading}</h3>
              <ul>
                {block.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <div className="modal-stack">
          <h3>{labels.stackLabel}</h3>
          <ul className="tags">
            {project.stack.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
