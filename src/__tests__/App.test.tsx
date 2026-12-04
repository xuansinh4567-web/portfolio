import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';

describe('Mai Xuân Sinh Portfolio V4', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders English content by default and switches cleanly to Vietnamese', () => {
    render(<App />);
    expect(screen.getByText(/JAVA DEVELOPER INTERN · HO CHI MINH CITY/i)).toBeInTheDocument();
    expect(screen.getByText(/Problems Solved, Role & Lessons Learned/i)).toBeInTheDocument();

    const langBtn = screen.getByRole('button', {
      name: /Switch language between English and Vietnamese/i,
    });
    fireEvent.click(langBtn);

    expect(screen.getByText(/THỰC TẬP SINH JAVA BACKEND/i)).toBeInTheDocument();
    expect(screen.getByText(/Bài Toán Đặt Ra, Vai Trò & Bài Học Đúc Kết/i)).toBeInTheDocument();
  });

  it('autoplays coder and chatbot dialogue without manual refresh or [1/4] counter', () => {
    vi.useFakeTimers();
    const { container } = render(<App />);

    // No manual counter or refresh button in bubbles
    expect(container.textContent).not.toContain('[1/4]');
    expect(container.textContent).not.toContain('↻');

    // Starts with Sinh (coder) speaking
    const transcript = screen.getByTestId('dialogue-transcript');
    expect(transcript.textContent).toMatch(/Sinh:.*Yoga at 7 PM/i);

    // Advance timers past typing + hold duration so Nexus AI replies automatically
    act(() => {
      vi.advanceTimersByTime(6000);
    });
    expect(transcript.textContent).toMatch(/Nexus AI:.*Checking Coach/i);
  });

  it('toggles bold tier selection when clicking a pyramid tag below', () => {
    const { container } = render(<App />);
    const tierBtn = screen.getByRole('button', { name: /01 · SQL Schema & Flyway/i });
    expect(tierBtn).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(tierBtn);
    expect(tierBtn).toHaveAttribute('aria-pressed', 'true');
    expect(container.querySelector('.pyramid-legend')).toHaveClass('has-selection');

    fireEvent.click(tierBtn);
    expect(tierBtn).toHaveAttribute('aria-pressed', 'false');
    expect(container.querySelector('.pyramid-legend')).not.toHaveClass('has-selection');
  });

  it('toggles light and dark editorial themes', () => {
    render(<App />);
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');

    const themeBtn = screen.getByRole('button', { name: /Toggle dark and light theme/i });
    fireEvent.click(themeBtn);
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });

  it('opens screenshot lightbox on click and closes on Escape', () => {
    render(<App />);
    const galleryFrames = screen.getAllByRole('button', { name: /CLICK SCREENSHOT TO ENLARGE/i });
    fireEvent.click(galleryFrames[0]);

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('enforces privacy (hides phone number), clean repo URLs, and excludes unrelated projects', () => {
    const { container } = render(<App />);
    const fullText = container.textContent || '';

    expect(fullText).not.toContain('0775882797');
    expect(fullText).not.toContain('EquiFlow');
    expect(fullText).not.toContain('TMEC');
    expect(fullText).not.toContain('StudyHub');
    expect(fullText.toLowerCase()).not.toContain('commit');
    expect(fullText).not.toContain('270+');
    expect(fullText).not.toContain('280+');

    const anchors = Array.from(container.querySelectorAll('a[href^="https://github.com/"]'));
    expect(anchors.length).toBeGreaterThanOrEqual(3);
    anchors.forEach((a) => {
      expect(a.getAttribute('href')?.endsWith('.git')).toBe(false);
    });
  });
});
