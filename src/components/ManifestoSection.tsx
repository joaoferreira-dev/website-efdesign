import { useEffect, useRef, useState } from 'react';

const PHRASES = [
  { text: 'Agentes de IA escrevem código, testes e documentação em paralelo. ', accent: false },
  { text: 'A decisão sobre cada regra continua sendo nossa e sua. ', accent: false },
  { text: 'O Ocupo começou em ', accent: false },
  { text: '4 de outubro de 2026', accent: true },
  { text: ' e vendia assinatura por cartão no dia 14.', accent: false },
];

export function ManifestoSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(() => {
    if (typeof window === 'undefined') return 1;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 0.2;
  });

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setProgress(1);
      return;
    }

    let rafId = 0;

    const updateProgress = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Smoothly illuminate between entering lower half and leaving upper third
      const raw = (vh * 0.78 - rect.top) / (vh * 0.68);
      const clamped = Math.min(1, Math.max(0.15, raw));
      setProgress(clamped);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        updateProgress();
      });
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="section manifesto-section"
      aria-label="Como trabalhamos com inteligência artificial"
    >
      <div className="wrap">
        <p className="manifesto-text">
          {PHRASES.map((phrase, idx) => {
            const threshold = idx / PHRASES.length;
            const lit = progress >= threshold + 0.12;
            return (
              <span
                key={idx}
                className="manifesto-phrase"
                style={{
                  opacity: lit ? 1 : 0.24,
                  color: lit && phrase.accent ? 'var(--accent)' : 'var(--ink)',
                }}
              >
                {phrase.text}
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
}
