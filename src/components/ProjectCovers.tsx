import type { ProjectMeta } from '../data/portfolio';

/** Collage for MoMo MIRA: landing page with two phone screens on top. */
export function MomoCover() {
  return (
    <div className="cover-momo">
      <img className="momo-bg" src="/images/momo-landing.jpg" alt="" loading="lazy" />
      <div className="phone phone-a">
        <img src="/images/momo-confirm-police.jpg" alt="" loading="lazy" />
      </div>
      <div className="phone phone-b">
        <img src="/images/momo-cooling.jpg" alt="" loading="lazy" />
      </div>
    </div>
  );
}

/** Illustrated cover for Dev Tech Radar: radar sweep + Telegram digest mock. */
export function RadarCover({ large = false }: { large?: boolean }) {
  return (
    <div className={`cover-radar ${large ? 'is-large' : ''}`}>
      <div className="radar-rings" aria-hidden="true">
        <span />
        <span />
        <span />
        <i className="radar-sweep" />
      </div>
      <div className="tg-card">
        <div className="tg-head">
          <span className="tg-avatar">📡</span>
          <div>
            <strong>Dev Tech Radar</strong>
            <small>bot · 07:00</small>
          </div>
        </div>
        <div className="tg-msg">
          <p className="tg-title">🐙 GitHub Trending</p>
          <p>
            <b>1. agent-kit</b> — Nó là gì? Bộ công cụ xây AI agent…
          </p>
          <p className="tg-title">🟧 Hacker News</p>
          <p>
            <b>2. Postgres 18</b> — Tại sao hot? Async I/O nhanh hơn…
          </p>
          <p className="tg-title">🤗 Hugging Face Papers</p>
          <p className="tg-fade">
            <b>3. …</b>
          </p>
        </div>
      </div>
    </div>
  );
}

export function ProjectCover({ project }: { project: ProjectMeta }) {
  if (project.cover === 'momo') return <MomoCover />;
  if (project.cover === 'radar') return <RadarCover />;
  const first = project.gallery[0];
  return (
    <div className="cover-image">
      {first && <img src={first.src} alt="" loading="lazy" />}
    </div>
  );
}
