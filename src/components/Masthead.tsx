import type { Locale, PortfolioContent, Theme } from '../data/portfolio';

interface MastheadProps {
  nav: PortfolioContent['nav'];
  locale: Locale;
  theme: Theme;
  onToggleLocale: () => void;
  onToggleTheme: () => void;
}

export function Masthead({
  nav,
  locale,
  theme,
  onToggleLocale,
  onToggleTheme,
}: MastheadProps) {
  return (
    <header className="masthead mono">
      <div className="mast-cell">
        <a href="#top" className="mast-brand">
          MXS // FOLIO ’26
        </a>
      </div>

      <nav className="mast-cell mast-nav" aria-label="Primary sections">
        <a href="#about">{nav.about}</a>
        <a href="#work">{nav.work}</a>
        <a href="#stack">{nav.stack}</a>
        <a href="#contact">{nav.contact}</a>
      </nav>

      <div className="mast-cell">
        <button
          type="button"
          className="btn-ctrl mono"
          onClick={onToggleLocale}
          aria-label="Switch language between English and Vietnamese"
        >
          {locale === 'en' ? 'VI / EN' : 'EN / VI'}
        </button>
        <button
          type="button"
          className="btn-ctrl mono"
          onClick={onToggleTheme}
          aria-label="Toggle dark and light theme"
        >
          {theme === 'light' ? 'INK DARK' : 'PAPER LIGHT'}
        </button>
        <a
          href="/Mai_Xuan_Sinh_CV.pdf"
          download="Mai_Xuan_Sinh_Java_Intern_CV.pdf"
          className="btn-ctrl solid mono"
        >
          {nav.downloadCv}
        </a>
      </div>
    </header>
  );
}
