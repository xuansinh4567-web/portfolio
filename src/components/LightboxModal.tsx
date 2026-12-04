import { useEffect, useRef } from 'react';
import type { ScreenshotItem } from '../data/portfolio';

interface LightboxModalProps {
  shot: ScreenshotItem | null;
  onClose: () => void;
}

export function LightboxModal({ shot, onClose }: LightboxModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!shot) return;
    closeBtnRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [shot, onClose]);

  if (!shot) return null;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={shot.label}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="lightbox-inner">
        <div className="lightbox-top mono">
          <span>
            <strong>{shot.label}</strong> — {shot.caption}
          </span>
          <button
            ref={closeBtnRef}
            type="button"
            className="btn-ctrl mono"
            style={{ color: '#efeae0', borderColor: '#efeae0' }}
            onClick={onClose}
          >
            ✕ ESC
          </button>
        </div>
        <img src={shot.src} alt={shot.label} className="lightbox-img" />
      </div>
    </div>
  );
}
