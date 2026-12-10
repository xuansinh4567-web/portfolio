import { useEffect, useState } from 'react';
import { Download, Moon, Sun } from 'lucide-react';
import { CV_FILENAME, CV_URL, type Locale, type PortfolioContent, type Theme } from '../data/portfolio';

interface NavProps {
  nav: PortfolioContent['nav'];
  locale: Locale;
  theme: Theme;
  onToggleLocale: () => void;
  onToggleTheme: () => void;
}

const SECTIONS = ['about', 'work', 'stack', 'contact'] as const;

export function Nav({ nav, locale, theme, onToggleLocale, onToggleTheme }: NavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      let current = '';
      for (const id of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav-inner">
        <a href="#top" className="nav-brand" aria-label="Mai Xuân Sinh — home">
          <span className="brand-mark">MXS</span>
          <span className="brand-name">Mai Xuân Sinh</span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {SECTIONS.map((id) => (
            <a key={id} href={`#${id}`} className={active === id ? 'is-active' : ''}>
              {nav[id]}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-btn lang-btn"
            onClick={onToggleLocale}
            aria-label="Switch language between English and Vietnamese"
          >
            <span className={locale === 'en' ? 'on' : ''}>EN</span>
            <span className={locale === 'vi' ? 'on' : ''}>VI</span>
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label="Toggle dark and light theme"
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <a href={CV_URL} download={CV_FILENAME} className="btn btn-primary btn-sm nav-cv">
            <Download size={15} />
            <span>{nav.cv}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
