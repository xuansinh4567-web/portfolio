import { useCallback, useEffect, useState } from 'react';
import {
  Award,
  Brain,
  Check,
  Code2,
  Copy,
  Database,
  Download,
  Github,
  GraduationCap,
  Languages,
  Layout,
  Mail,
  MapPin,
  Server,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
} from 'lucide-react';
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
import { ProjectCard, trackSpotlight } from './components/ProjectCard';
import { ProjectModal } from './components/ProjectModal';
import { useReveal } from './hooks/useReveal';

const ABOUT_ICONS = [Code2, Workflow, Users, Sparkles];
const STACK_ICONS = [Server, Layout, Database, Brain, ShieldCheck];

function readPref<T extends string>(key: string, allowed: readonly T[], fallback: T): T {
  try {
    const v = localStorage.getItem(key);
    return v && (allowed as readonly string[]).includes(v) ? (v as T) : fallback;
  } catch {
    return fallback;
  }
}

export function App() {
  const [locale, setLocale] = useState<Locale>(() => readPref('mxs-locale', ['en', 'vi'] as const, 'en'));
  const [theme, setTheme] = useState<Theme>(() => readPref('mxs-theme', ['dark', 'light'] as const, 'dark'));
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
            <div className="section-head reveal" data-reveal>
              <span className="eyebrow">{t.about.eyebrow}</span>
              <h2 className="section-title">{t.about.title}</h2>
            </div>
            <div className="about-grid">
              {t.about.cards.map((c, i) => {
                const Icon = ABOUT_ICONS[i % ABOUT_ICONS.length];
                return (
                  <article key={c.title} className="card spotlight about-card reveal" data-reveal onMouseMove={trackSpotlight}>
                    <div className="icon-chip">
                      <Icon size={20} />
                    </div>
                    <h3>{c.title}</h3>
                    <p>{c.body}</p>
                    <ul className="tags">
                      {c.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="work" className="section">
          <div className="container">
            <div className="section-head reveal" data-reveal>
              <span className="eyebrow">{t.work.eyebrow}</span>
              <h2 className="section-title">{t.work.title}</h2>
              <p className="section-sub">{t.work.subtitle}</p>
            </div>
            <div className="bento">
              {PROJECTS.map((p) => (
                <ProjectCard
                  key={p.slug}
                  project={p}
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
            <div className="section-head reveal" data-reveal>
              <span className="eyebrow">{t.stack.eyebrow}</span>
              <h2 className="section-title">{t.stack.title}</h2>
            </div>
            <div className="stack-grid">
              {t.stack.groups.map((g, i) => {
                const Icon = STACK_ICONS[i % STACK_ICONS.length];
                return (
                  <article key={g.title} className="card spotlight stack-card reveal" data-reveal onMouseMove={trackSpotlight}>
                    <div className="stack-head">
                      <div className="icon-chip">
                        <Icon size={20} />
                      </div>
                      <div>
                        <h3>{g.title}</h3>
                        <span className="stack-note">{g.note}</span>
                      </div>
                    </div>
                    <ul className="tags tags-lg">
                      {g.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section id="journey" className="section">
          <div className="container">
            <div className="section-head reveal" data-reveal>
              <span className="eyebrow">{t.journey.eyebrow}</span>
              <h2 className="section-title">{t.journey.title}</h2>
            </div>
            <div className="journey-grid">
              <article className="card spotlight edu-card reveal" data-reveal onMouseMove={trackSpotlight}>
                <div className="icon-chip">
                  <GraduationCap size={20} />
                </div>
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
                <div className="edu-lang">
                  <Languages size={16} />
                  <span>
                    <strong>{t.journey.langTitle}:</strong> {t.journey.langs}
                  </span>
                </div>
              </article>
              <article className="card spotlight cert-card reveal" data-reveal onMouseMove={trackSpotlight}>
                <div className="icon-chip">
                  <Award size={20} />
                </div>
                <h3>{t.journey.certsTitle}</h3>
                <ul className="cert-list">
                  {t.journey.certs.map((c) => (
                    <li key={c.title}>
                      <span>{c.title}</span>
                      <small>{c.issuer}</small>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section">
          <div className="container">
            <div className="contact-card reveal" data-reveal>
              <div className="contact-glow" aria-hidden="true" />
              <span className="eyebrow">{t.contact.eyebrow}</span>
              <h2 className="contact-title">{t.contact.title}</h2>
              <p className="contact-body">{t.contact.body}</p>

              <div className="email-row">
                <a href={`mailto:${EMAIL}`} className="email-link">
                  {EMAIL}
                </a>
                <button type="button" className="icon-btn" onClick={copyEmail} aria-label={t.contact.copy}>
                  {copied ? <Check size={17} /> : <Copy size={17} />}
                </button>
                <span className={`copied-toast ${copied ? 'show' : ''}`} role="status">
                  {copied ? t.contact.copied : ''}
                </span>
              </div>

              <div className="hero-actions center">
                <a href={`mailto:${EMAIL}`} className="btn btn-primary">
                  <Mail size={16} />
                  {t.contact.email}
                </a>
                <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  <Github size={16} />
                  github.com/xuansinh4567-web
                </a>
                <a href={CV_URL} download={CV_FILENAME} className="btn btn-ghost">
                  <Download size={16} />
                  {t.nav.cv}
                </a>
              </div>
              <div className="contact-loc">
                <MapPin size={15} />
                {t.contact.location}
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
