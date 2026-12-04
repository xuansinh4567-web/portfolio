import { useEffect, useRef, useState } from 'react';
import type { DialogueLine, PyramidTier, Theme } from '../data/portfolio';
import { buildCoderScene, type SceneLiveState, type Speaker } from './scene/buildCoderScene';
import { MONO_FAMILY } from './scene/textures';

interface HeroCoderScene3DProps {
  theme: Theme;
  sceneHint: string;
  coderName: string;
  botName: string;
  dialogue: DialogueLine[];
  tiers: PyramidTier[];
}

const TYPE_INTERVAL_MS = 26;
const holdDuration = (len: number) => Math.max(2400, len * 42);

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function HeroCoderScene3D({
  theme,
  sceneHint,
  coderName,
  botName,
  dialogue,
  tiers,
}: HeroCoderScene3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const coderBubbleRef = useRef<HTMLDivElement | null>(null);
  const botBubbleRef = useRef<HTMLDivElement | null>(null);
  const tiersRef = useRef(tiers);
  tiersRef.current = tiers;
  const liveRef = useRef<SceneLiveState>({
    speaker: 'coder',
    talking: false,
    progress: 0,
    selectedTier: -1,
  });

  const [lineIdx, setLineIdx] = useState(0);
  const [typed, setTyped] = useState(0);
  const [selectedTier, setSelectedTier] = useState(-1);

  const count = dialogue.length;
  const safeIdx = count ? lineIdx % count : 0;
  const line = count ? dialogue[safeIdx] : undefined;
  const fullLen = line?.text.length ?? 0;
  const isTyping = typed < fullLen;

  // Share dialogue + tier state with the render loop without re-building the scene.
  useEffect(() => {
    liveRef.current.speaker = line?.who ?? 'coder';
    liveRef.current.talking = isTyping;
    liveRef.current.progress = fullLen ? typed / fullLen : 1;
    liveRef.current.selectedTier = selectedTier;
  }, [line, isTyping, typed, fullLen, selectedTier]);

  // Autoplay script: type each line, hold, then hand over to the other speaker.
  useEffect(() => {
    if (!count) return;
    const len = dialogue[lineIdx % count].text.length;
    const next = () => setLineIdx((i) => (i + 1) % count);
    let typeTimer: ReturnType<typeof setInterval> | undefined;
    let holdTimer: ReturnType<typeof setTimeout> | undefined;

    if (prefersReducedMotion()) {
      setTyped(len);
      holdTimer = setTimeout(next, holdDuration(len) + 1200);
    } else {
      let n = 0;
      setTyped(0);
      typeTimer = setInterval(() => {
        n += 1;
        setTyped(n);
        if (n >= len) {
          clearInterval(typeTimer);
          holdTimer = setTimeout(next, holdDuration(len));
        }
      }, TYPE_INTERVAL_MS);
    }
    return () => {
      if (typeTimer) clearInterval(typeTimer);
      if (holdTimer) clearTimeout(holdTimer);
    };
  }, [lineIdx, dialogue, count]);

  // Build the WebGL scene once fonts are ready (labels are drawn into textures).
  const tierKey = tiers.map((t) => `${t.num}:${t.short}`).join('|');
  useEffect(() => {
    const host = mountRef.current;
    if (!host) return;
    let disposed = false;
    let teardown: (() => void) | null = null;

    const init = () => {
      if (disposed) return;
      teardown = buildCoderScene(host, {
        theme,
        tiers: tiersRef.current,
        live: liveRef,
        coderBubble: coderBubbleRef,
        botBubble: botBubbleRef,
        onSelectTier: (idx) => setSelectedTier((prev) => (prev === idx ? -1 : idx)),
      });
    };

    const fonts = typeof document !== 'undefined' ? document.fonts : undefined;
    if (fonts && typeof fonts.load === 'function') {
      Promise.all([fonts.load(`700 32px ${MONO_FAMILY}`), fonts.load(`800 32px ${MONO_FAMILY}`)])
        .catch(() => undefined)
        .then(init);
    } else {
      init();
    }

    return () => {
      disposed = true;
      teardown?.();
    };
  }, [theme, tierKey]);

  // Text shown in each bubble: the active speaker types, the other keeps its last line while fading out.
  const textFor = (who: Speaker): string => {
    if (!line) return '';
    if (line.who === who) return line.text.slice(0, typed);
    for (let k = 1; k <= count; k += 1) {
      const prev = dialogue[(safeIdx - k + count) % count];
      if (prev.who === who) return prev.text;
    }
    return '';
  };

  const renderBubble = (who: Speaker) => {
    const active = line?.who === who;
    return (
      <div
        ref={who === 'coder' ? coderBubbleRef : botBubbleRef}
        className={`scene-bubble ${who} ${active ? 'is-active' : ''}`}
        aria-hidden="true"
      >
        <div className="scene-bubble-name mono">{who === 'coder' ? coderName : botName}</div>
        <div className="scene-bubble-text">
          {textFor(who)}
          {active && isTyping && <span className="type-caret" />}
        </div>
      </div>
    );
  };

  return (
    <div className="coder-stage">
      <div className="stage-badge-top mono">
        <span>+ INTERACTIVE 3D ENGINEERING PYRAMID</span>
        <span>{sceneHint}</span>
      </div>

      {renderBubble('coder')}
      {renderBubble('bot')}
      <p className="sr-only" data-testid="dialogue-transcript">
        {line ? `${line.who === 'coder' ? coderName : botName}: ${line.text}` : ''}
      </p>

      <div ref={mountRef} className="coder-canvas-mount" data-testid="coder-3d-stage" />

      <div className={`pyramid-legend mono ${selectedTier !== -1 ? 'has-selection' : ''}`}>
        {tiers.map((tier, idx) => (
          <button
            key={tier.num}
            type="button"
            className={`tier-chip ${selectedTier === idx ? 'active' : ''}`}
            aria-pressed={selectedTier === idx}
            onClick={() => setSelectedTier((prev) => (prev === idx ? -1 : idx))}
          >
            {tier.num} · {tier.label}
          </button>
        ))}
      </div>
    </div>
  );
}
