import { useEffect, useState } from 'react';
import {
  PORTFOLIO_DATA,
  type Locale,
  type ScreenshotItem,
  type Theme,
} from './data/portfolio';
import { Masthead } from './components/Masthead';
import { HeroCoderScene3D } from './components/HeroCoderScene3D';
import { CaseStudySection } from './components/CaseStudySection';
import { LightboxModal } from './components/LightboxModal';

export function App() {
  const [locale, setLocale] = useState<Locale>('en');
  const [theme, setTheme] = useState<Theme>('light');
  const [scrollPct, setScrollPct] = useState(0);
  const [copied, setCopied] = useState(false);
  const [lightboxShot, setLightboxShot] = useState<ScreenshotItem | null>(null);

  const content = PORTFOLIO_DATA[locale];

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('lang', locale);
  }, [theme, locale]);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const denom = h.scrollHeight - h.clientHeight;
      setScrollPct(denom > 0 ? (h.scrollTop / denom) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('xuansinh4567@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div id="top">
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${scrollPct}%` }} />
      </div>

      <Masthead
        nav={content.nav}
        locale={locale}
        theme={theme}
        onToggleLocale={() => setLocale((l) => (l === 'en' ? 'vi' : 'en'))}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
      />

      <main className="sheet">
        {/* 1. HERO + 3D CODER & ENGINEERING PYRAMID */}
        <section className="hero-grid">
          <div className="hero-left">
            <div>
              <div className="kicker mono">{content.hero.kicker}</div>
              <h1 className="hero-name serif">{content.hero.name}</h1>
              <p className="hero-headline serif">{content.hero.headline}</p>
              <p className="hero-summary">{content.hero.summary}</p>
              <div className="hero-meta mono">{content.hero.meta}</div>
            </div>

            <div className="hero-actions mono">
              <a href="#work" className="btn-lg">
                {content.hero.ctaPrimary}
              </a>
              <a
                href="/Mai_Xuan_Sinh_CV.pdf"
                download="Mai_Xuan_Sinh_Java_Intern_CV.pdf"
                className="btn-lg outline"
              >
                {content.hero.ctaCv}
              </a>
              <a
                href="https://github.com/xuansinh4567-web"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-lg outline"
              >
                {content.hero.ctaGithub}
              </a>
            </div>
          </div>

          <HeroCoderScene3D
            theme={theme}
            sceneHint={content.hero.sceneHint}
            coderName={content.hero.coderName}
            botName={content.hero.botName}
            dialogue={content.hero.dialogue}
            tiers={content.hero.pyramidTiers}
          />
        </section>

        {/* 2. FOUR MEMORY ANCHORS */}
        <section className="metrics-grid" aria-label="Key highlights">
          {content.metrics.map((m) => (
            <div key={m.label} className="metric-box">
              <div className="metric-value serif">
                {m.value}
                {m.suffix && <span className="metric-suffix">{m.suffix}</span>}
              </div>
              <div className="metric-label mono">{m.label}</div>
            </div>
          ))}
        </section>

        {/* 3. WHO I AM & HOW I WORK */}
        <section id="about">
          <div className="section-band">
            <div>
              <div className="section-code mono">{content.about.sectionCode}</div>
              <h2 className="section-title serif">{content.about.title}</h2>
            </div>
            <p className="section-sub">{content.about.subtitle}</p>
          </div>

          <div className="pillars-grid">
            {content.about.pillars.map((p) => (
              <div key={p.num} className="pillar-card">
                <div>
                  <div className="pillar-num serif">{p.num}.</div>
                  <h3 className="pillar-title serif">{p.title}</h3>
                  <p className="pillar-body">{p.body}</p>
                </div>
                <div className="pillar-highlight mono">{p.highlight}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. DEEP-DIVE CASE STUDIES */}
        <section id="work">
          <div className="section-band">
            <div>
              <div className="section-code mono">{content.workHeader.sectionCode}</div>
              <h2 className="section-title serif">{content.workHeader.title}</h2>
            </div>
            <p className="section-sub">{content.workHeader.subtitle}</p>
          </div>

          {content.projects.map((proj) => (
            <CaseStudySection
              key={proj.slug}
              project={proj}
              galleryHint={content.workHeader.galleryHint}
              onOpenLightbox={setLightboxShot}
            />
          ))}
        </section>

        {/* 5. CORE ENGINEERING STACK */}
        <section id="stack">
          <div className="section-band">
            <div>
              <div className="section-code mono">{content.stackSection.sectionCode}</div>
              <h2 className="section-title serif">{content.stackSection.title}</h2>
            </div>
            <p className="section-sub">{content.stackSection.subtitle}</p>
          </div>

          <div>
            {content.stackSection.rows.map((row) => (
              <div key={row.code} className="stack-row">
                <span className="mono" style={{ color: 'var(--accent)', fontWeight: 700 }}>
                  {row.code} //
                </span>
                <strong style={{ fontSize: '16px' }}>{row.category}</strong>
                <div className="stack-pills mono">
                  {row.items.map((item) => (
                    <span key={item} className="stack-pill">
                      {item}
                    </span>
                  ))}
                </div>
                <span className="mono" style={{ fontSize: '10.5px', textAlign: 'right' }}>
                  {row.badge}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* 6. EDUCATION, CERTIFICATIONS & CONTACT */}
        <footer id="contact">
          <div className="section-band">
            <div>
              <div className="section-code mono">{content.credentials.sectionCode}</div>
              <h2 className="section-title serif">{content.credentials.contactHeading}</h2>
            </div>
          </div>

          <div className="credentials-grid">
            <div className="cred-col">
              <h3 className="serif" style={{ fontSize: '28px', marginBottom: '4px' }}>
                {content.credentials.eduTitle}
              </h3>
              <div
                className="mono"
                style={{ fontSize: '11.5px', color: 'var(--accent)', marginBottom: '16px' }}
              >
                {content.credentials.eduMeta}
              </div>

              <ul className="story-list" style={{ marginBottom: '26px' }}>
                {content.credentials.honors.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>

              <div className="mono" style={{ fontSize: '11px', fontWeight: 700 }}>
                {content.credentials.certsHeading}
              </div>
              <ul className="cert-list mono">
                {content.credentials.certs.map((c) => (
                  <li key={c.title}>
                    <span>{c.title}</span>
                    <strong style={{ color: 'var(--accent)' }}>{c.issuer}</strong>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="cred-col"
              style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
            >
              <div>
                <div className="mono" style={{ fontSize: '11px', color: 'var(--accent)' }}>
                  {content.credentials.copyHint}
                </div>
                <button
                  type="button"
                  className="email-copy-btn serif"
                  onClick={handleCopyEmail}
                >
                  {copied ? content.credentials.copiedLabel : 'xuansinh4567@gmail.com'}
                </button>
                <p style={{ fontSize: '15px', color: 'var(--ink-muted)', marginBottom: '12px' }}>
                  {content.credentials.availability}
                </p>
                <div className="mono" style={{ fontSize: '11.5px', color: 'var(--ink-muted)' }}>
                  {content.credentials.location}
                </div>
                <div className="mono" style={{ fontSize: '11.5px', marginTop: '4px' }}>
                  GITHUB.COM/XUANSINH4567-WEB
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '28px' }}>
                <a href="mailto:xuansinh4567@gmail.com" className="btn-lg mono">
                  {content.credentials.sendEmail}
                </a>
                <a
                  href="/Mai_Xuan_Sinh_CV.pdf"
                  download="Mai_Xuan_Sinh_Java_Intern_CV.pdf"
                  className="btn-lg outline mono"
                >
                  {content.nav.downloadCv}
                </a>
              </div>
            </div>
          </div>
        </footer>
      </main>

      <LightboxModal shot={lightboxShot} onClose={() => setLightboxShot(null)} />
    </div>
  );
}

export default App;
