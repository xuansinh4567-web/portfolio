import { fireEvent, render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from '../App';

describe('Mai Xuân Sinh portfolio', () => {
  beforeEach(() => {
    localStorage.clear();
    document.body.style.overflow = '';
  });

  it('renders English by default and switches to Vietnamese', () => {
    render(<App />);
    expect(screen.getByText(/Java Backend & Full-Stack Developer/i)).toBeInTheDocument();
    expect(screen.getByText(/Projects I built and shipped/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Switch language between English and Vietnamese/i }));

    expect(screen.getByText(/Lập trình viên Java Backend & Full-Stack/i)).toBeInTheDocument();
    expect(screen.getByText(/Những sản phẩm mình đã xây dựng/i)).toBeInTheDocument();
    expect(document.documentElement.getAttribute('lang')).toBe('vi');
  });

  it('starts in dark theme and toggles to light, remembering the choice', () => {
    render(<App />);
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');

    fireEvent.click(screen.getByRole('button', { name: /Toggle dark and light theme/i }));
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(localStorage.getItem('mxs-theme')).toBe('light');
  });

  it('shows the five selected GitHub projects and excludes dropped ones', () => {
    const { container } = render(<App />);
    for (const title of ['MoMo MIRA', 'Nexus Sports Center', 'GoWithBae', 'Dev Tech Radar', 'Van Gogh: Starry Night']) {
      expect(screen.getByRole('heading', { level: 3, name: title })).toBeInTheDocument();
    }
    const text = container.textContent ?? '';
    expect(text).not.toContain('StudyFlow');
    expect(text).not.toContain('EquiFlow');
  });

  it('opens a case study dialog, navigates screenshots and closes on Escape', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Case study: MoMo MIRA/i }));

    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByRole('heading', { level: 2, name: 'MoMo MIRA' })).toBeInTheDocument();
    expect(within(dialog).getByText(/Engineering decisions/i)).toBeInTheDocument();
    expect(document.body.style.overflow).toBe('hidden');

    const tabs = within(dialog).getAllByRole('tab');
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
    fireEvent.click(within(dialog).getByRole('button', { name: /Next screenshot/i }));
    expect(tabs[1]).toHaveAttribute('aria-selected', 'true');

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe('');
  });

  it('keeps personal data private and links are clean', () => {
    const { container } = render(<App />);
    const text = container.textContent ?? '';
    expect(text).not.toContain('0775882797');
    expect(text.toLowerCase()).not.toContain('commit');

    const anchors = Array.from(container.querySelectorAll('a[href^="https://github.com/"]'));
    expect(anchors.length).toBeGreaterThanOrEqual(6);
    anchors.forEach((a) => {
      expect(a.getAttribute('href')?.endsWith('.git')).toBe(false);
      expect(a.getAttribute('rel')).toContain('noopener');
    });
  });
});
