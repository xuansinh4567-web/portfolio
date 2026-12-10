import { ArrowDownRight, Download, Github } from 'lucide-react';
import { CV_FILENAME, CV_URL, GITHUB_URL, type PortfolioContent } from '../data/portfolio';

interface HeroProps {
  hero: PortfolioContent['hero'];
  stats: PortfolioContent['stats'];
}

export function Hero({ hero, stats }: HeroProps) {
  return (
    <section className="hero" aria-labelledby="hero-name">
      <div className="container">
        <div className="hero-top reveal" data-reveal>
          <span className="status">
            <i className="status-dot" />
            {hero.status}
          </span>
          <span className="hero-index">Portfolio / 2026</span>
        </div>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-greeting reveal" data-reveal>{hero.greeting}</p>
            <h1 id="hero-name" className="hero-name reveal" data-reveal>
              {hero.name}
              <span className="accent-dot">.</span>
            </h1>
            <p className="hero-role reveal" data-reveal>{hero.role}</p>
            <p className="hero-summary reveal" data-reveal>{hero.summary}</p>

            <div className="hero-actions reveal" data-reveal>
              <a href="#work" className="btn btn-primary">
                {hero.ctaWork}
                <ArrowDownRight size={18} />
              </a>
              <a href={CV_URL} download={CV_FILENAME} className="btn btn-outline">
                <Download size={16} />
                {hero.ctaCv}
              </a>
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                <Github size={16} />
                {hero.ctaGithub}
              </a>
            </div>
          </div>

          <dl className="spec reveal" data-reveal>
            {hero.spec.map((row) => (
              <div key={row.k} className="spec-row">
                <dt>{row.k}</dt>
                <dd>{row.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <dl className="stats reveal" data-reveal>
          {stats.map((s) => (
            <div key={s.label} className="stat">
              <dt className="stat-value">{s.value}</dt>
              <dd className="stat-label">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
