import { useCallback, useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, Github, Mail } from 'lucide-react';
import {
  CV_FILENAME,
  CV_URL,
  EMAIL,
  GITHUB_URL,
  PORTFOLIO_DATA,
  PROJECTS,
  type Locale,
  type Theme,
} from './data/portfolio';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { ProjectCard } from './components/ProjectCard';
import { ProjectModal } from './components/ProjectModal';
import { useReveal } from './hooks/useReveal';

function readPref<T extends string>(key: string, allowed: readonly T[], fallback: T): T {
  try {
    const v = localStorage.getItem(key);
    return v && (allowed as readonly string[]).includes(v) ? (v as T) : fallback;
  } catch {
    return fallback;
  }
}

function SectionHead({ num, eyebrow, title, sub }: { num: string; eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="section-head reveal" data-reveal>
      <div className="section-label">
        <span>{num}</span>
        <span>{eyebrow}</span>
      </div>
      <div>
        <h2 className="section-title">{title}</h2>
        {sub && <p className="section-sub">{sub}</p>}
      </div>
    </div>
  );
}

export function App() {
  const [locale, setLocale] = useState<Locale>(() => readPref('mxs-locale', ['en', 'vi'] as const, 'en'));
  const [theme, setTheme] = useState<Theme>(() => readPref('mxs-theme', ['light', 'dark'] as const, 'light'));
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const t = PORTFOLIO_DATA[locale];
  useReveal(locale);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('lang', locale);
    try {
      localStorage.setItem('mxs-theme', theme);
      localStorage.setItem('mxs-locale', locale);
    } catch {
      /* storage unavailable */
    }
  }, [theme, locale]);

  const closeModal = useCallback(() => setOpenSlug(null), []);

  const copyEmail = () => {
    navigator.clipboard?.writeText(EMAIL).catch(() => undefined);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const openProject = PROJECTS.find((p) => p.slug === openSlug);

  return (
    <div id="top">
      <Nav
        nav={t.nav}
        locale={locale}
        theme={theme}
        onToggleLocale={() => setLocale((l) => (l === 'en' ? 'vi' : 'en'))}
        onToggleTheme={() => setTheme((th) => (th === 'dark' ? 'light' : 'dark'))}
      />

      <main>
        <Hero hero={t.hero} stats={t.stats} />

        {/* ABOUT */}
        <section id="about" className="section">
          <div className="container">
            <SectionHead num="01" eyebrow={t.about.eyebrow} title={t.about.title} />
            <div className="grid-lines-4">
              {t.about.cards.map((c, i) => (
                <article key={c.title} className="cell about-cell reveal" data-reveal>
                  <span className="cell-num">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                  <ul className="tags">
                    {c.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="work" className="section">
          <div className="container">
            <SectionHead num="02" eyebrow={t.work.eyebrow} title={t.work.title} sub={t.work.subtitle} />
            <div className="bento">
              {PROJECTS.map((p, i) => (
                <ProjectCard
                  key={p.slug}
                  project={p}
                  index={i}
                  copy={t.projects[p.slug]}
                  labels={t.work}
                  onOpen={() => setOpenSlug(p.slug)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* STACK */}
        <section id="stack" className="section">
          <div className="container">
            <SectionHead num="03" eyebrow={t.stack.eyebrow} title={t.stack.title} />
            <div className="stack-table">
              {t.stack.groups.map((g, i) => (
                <div key={g.title} className="stack-row reveal" data-reveal>
                  <span className="cell-num">{String(i + 1).padStart(2, '0')}</span>
                  <div className="stack-cat">
                    <h3>{g.title}</h3>
                    <span>{g.note}</span>
                  </div>
                  <ul className="tags tags-lg">
                    {g.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section id="journey" className="section">
          <div className="container">
            <SectionHead num="04" eyebrow={t.journey.eyebrow} title={t.journey.title} />
            <div className="journey-grid">
              <article className="cell edu-cell reveal" data-reveal>
                <h3>{t.journey.eduTitle}</h3>
                <div className="edu-meta">{t.journey.eduMeta}</div>
                <ul className="check-list">
                  {t.journey.honors.map((h) => (
                    <li key={h}>
                      <Check size={16} />
                      {h}
                    </li>
                  ))}
                </ul>
                <p className="edu-lang">
                  <strong>{t.journey.langTitle}</strong>
                  {t.journey.langs}
                </p>
              </article>
              <article className="cell cert-cell reveal" data-reveal>
                <h3>{t.journey.certsTitle}</h3>
                <ol className="cert-list">
                  {t.journey.certs.map((c) => (
                    <li key={c.title}>
                      <span>{c.title}</span>
                      <small>{c.issuer}</small>
                    </li>
                  ))}
                </ol>
              </article>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="contact">
          <div className="container">
            <div className="contact-grid">
              <div>
                <div className="section-label on-accent">
                  <span>05</span>
                  <span>{t.contact.eyebrow}</span>
                </div>
                <h2 className="contact-title">{t.contact.title}</h2>
                <p className="contact-body">{t.contact.body}</p>
              </div>

              <div className="contact-side">
                <div className="email-row">
                  <a href={`mailto:${EMAIL}`} className="email-link">
                    {EMAIL}
                    <ArrowUpRight size={22} />
                  </a>
                  <button type="button" className="copy-btn" onClick={copyEmail} aria-label={t.contact.copy}>
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                    <span role="status">{copied ? t.contact.copied : t.contact.copy}</span>
                  </button>
                </div>
                <div className="contact-actions">
                  <a href={`mailto:${EMAIL}`} className="btn btn-ink">
                    <Mail size={16} />
                    {t.contact.email}
                  </a>
                  <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ink-outline">
                    <Github size={16} />
                    GitHub
                  </a>
                  <a href={CV_URL} download={CV_FILENAME} className="btn btn-ink-outline">
                    <Download size={16} />
                    {t.nav.cv}
                  </a>
                </div>
                <div className="contact-loc">{t.contact.location}</div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>© 2026 Mai Xuân Sinh</span>
          <span>{t.footer}</span>
        </div>
      </footer>

      {openProject && (
        <ProjectModal
          project={openProject}
          copy={t.projects[openProject.slug]}
          labels={t.work}
          onClose={closeModal}
        />
      )}
    </div>
  );
}

export default App;
