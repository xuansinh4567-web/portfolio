import { useState } from 'react';
import type { ProjectCaseStudy, ScreenshotItem } from '../data/portfolio';

interface CaseStudySectionProps {
  project: ProjectCaseStudy;
  galleryHint: string;
  onOpenLightbox: (shot: ScreenshotItem) => void;
}

export function CaseStudySection({
  project,
  galleryHint,
  onOpenLightbox,
}: CaseStudySectionProps) {
  const [activeShotIdx, setActiveShotIdx] = useState(0);
  const currentShot = project.screenshots[activeShotIdx] || project.screenshots[0];

  return (
    <article className="case-block" aria-labelledby={`proj-${project.slug}`}>
      {/* Header */}
      <div className="case-header-grid">
        <div>
          <div className="case-role mono">{project.roleBadge}</div>
          <h3 id={`proj-${project.slug}`} className="case-title serif">
            <span className="case-num-badge serif">{project.index}.</span>
            {project.title}
          </h3>
          <p className="case-subtitle">{project.subtitle}</p>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {project.repos.map((repo) => (
            <a
              key={repo.url}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ctrl solid mono"
            >
              {repo.label}
            </a>
          ))}
        </div>
      </div>

      {/* Tech Stack Tags */}
      <div className="tag-strip mono">
        {project.stack.map((tech) => (
          <span key={tech} className="tech-tag">
            {tech}
          </span>
        ))}
      </div>

      {/* Real Screenshot Showcase */}
      {currentShot && (
        <div className="gallery-zone">
          <div
            className="gallery-main-frame"
            role="button"
            tabIndex={0}
            aria-label={`${currentShot.label} — ${galleryHint}`}
            onClick={() => onOpenLightbox(currentShot)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpenLightbox(currentShot);
              }
            }}
          >
            <img
              src={currentShot.src}
              alt={currentShot.label}
              className="gallery-main-img"
              loading="lazy"
            />
            <div className="gallery-caption-bar">
              <div>
                <strong className="mono" style={{ fontSize: '11.5px', marginRight: '8px' }}>
                  [{currentShot.label}]
                </strong>
                <span style={{ color: 'var(--ink-muted)' }}>{currentShot.caption}</span>
              </div>
              <span className="mono" style={{ fontSize: '10.5px', color: 'var(--accent)', whiteSpace: 'nowrap' }}>
                {galleryHint}
              </span>
            </div>
          </div>

          {project.screenshots.length > 1 && (
            <div className="gallery-thumbs">
              {project.screenshots.map((shot, idx) => (
                <button
                  key={shot.src}
                  type="button"
                  className={`thumb-btn ${idx === activeShotIdx ? 'active' : ''}`}
                  onClick={() => setActiveShotIdx(idx)}
                >
                  <img src={shot.src} alt={shot.label} loading="lazy" />
                  <span className="thumb-lbl mono">
                    0{idx + 1}. {shot.label}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 2x2 Scannable Story Matrix: Problem -> Role -> Solution -> Learned */}
      <div className="story-matrix">
        {project.story.map((block) => (
          <div key={block.code} className="story-cell">
            <div className="story-code mono">{block.code}</div>
            <h4 className="story-heading serif">{block.heading}</h4>
            <ul className="story-list">
              {block.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </article>
  );
}
