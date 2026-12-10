import { ArrowDown, Download, Github } from 'lucide-react';
import { CV_FILENAME, CV_URL, GITHUB_URL, type PortfolioContent } from '../data/portfolio';

interface HeroProps {
  hero: PortfolioContent['hero'];
  stats: PortfolioContent['stats'];
}

const TICKER = [
  'Java', 'Spring Boot', 'TypeScript', 'React', 'Next.js', 'PostgreSQL', 'MySQL', 'Flyway',
  'OpenAPI', 'Docker', 'GitHub Actions', 'Gemini', 'Vector RAG', 'Vitest', 'JUnit 5', 'Three.js',
];

export function Hero({ hero, stats }: HeroProps) {
  return (
    <section className="hero" aria-labelledby="hero-name">
      <div className="hero-bg" aria-hidden="true">
        <div className="blob blob-a" />
        <div className="blob blob-b" />
        <div className="grid-lines" />
      </div>

      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="status-pill reveal" data-reveal>
            <span className="pulse-dot" />
            {hero.status}
          </div>
          <p className="hero-greeting reveal" data-reveal>{hero.greeting}</p>
          <h1 id="hero-name" className="hero-name reveal" data-reveal>
            <span className="gradient-text">{hero.name}</span>
          </h1>
          <p className="hero-role reveal" data-reveal>{hero.role}</p>
          <p className="hero-summary reveal" data-reveal>{hero.summary}</p>

          <div className="hero-actions reveal" data-reveal>
            <a href="#work" className="btn btn-primary">
              {hero.ctaWork}
              <ArrowDown size={16} />
            </a>
            <a href={CV_URL} download={CV_FILENAME} className="btn btn-ghost">
              <Download size={16} />
              {hero.ctaCv}
            </a>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <Github size={16} />
              {hero.ctaGithub}
            </a>
          </div>
        </div>

        <div className="code-card reveal" data-reveal aria-hidden="true">
          <div className="code-head">
            <span className="dot r" />
            <span className="dot y" />
            <span className="dot g" />
            <span className="code-file">engineer.ts</span>
          </div>
          <pre className="code-body">
            <code>
              <span className="c-k">export const</span> <span className="c-v">engineer</span> = {'{'}
              {'\n  '}<span className="c-p">name</span>: <span className="c-s">'Mai Xuân Sinh'</span>,
              {'\n  '}<span className="c-p">role</span>: <span className="c-s">'Backend &amp; Full-Stack'</span>,
              {'\n  '}<span className="c-p">base</span>: <span className="c-s">'Ho Chi Minh City'</span>,
              {'\n  '}<span className="c-p">stack</span>: [<span className="c-s">'Java'</span>, <span className="c-s">'Spring'</span>, <span className="c-s">'TS'</span>, <span className="c-s">'React'</span>],
              {'\n  '}<span className="c-p">loves</span>: [<span className="c-s">'clean APIs'</span>, <span className="c-s">'solid schemas'</span>],
              {'\n  '}<span className="c-p">ai</span>: <span className="c-s">'practical, with fallbacks'</span>,
              {'\n  '}<span className="c-p">openToWork</span>: <span className="c-b">true</span>,
              {'\n'}{'}'};<span className="caret" />
            </code>
          </pre>
          <div className="code-foot">
            <span>● main</span>
            <span className="ok">✓ build passing</span>
            <span>TypeScript</span>
          </div>
        </div>
      </div>

      <div className="container">
        <dl className="stats reveal" data-reveal>
          {stats.map((s) => (
            <div key={s.label} className="stat">
              <dt className="stat-value">{s.value}</dt>
              <dd className="stat-label">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span key={i}>{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
