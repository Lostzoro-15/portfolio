import { useEffect, useRef, useState } from 'react';

interface AltitudeBand {
  maxPct: number;
  label: string;
}

const ALTITUDE_BANDS: AltitudeBand[] = [
  { maxPct: 18, label: '0–12 km • Troposphere' },
  { maxPct: 36, label: '12–50 km • Stratosphere' },
  { maxPct: 54, label: '50–85 km • Mesosphere' },
  { maxPct: 72, label: '85–600 km • Thermosphere (Aurora & Orbit)' },
  { maxPct: 86, label: '600–10,000 km • Exosphere' },
  { maxPct: 101, label: 'Deep Space • Intergalactic Cluster' },
];

function getAltitudeLabel(pct: number): string {
  for (const band of ALTITUDE_BANDS) {
    if (pct < band.maxPct) return band.label;
  }
  return ALTITUDE_BANDS[ALTITUDE_BANDS.length - 1].label;
}

const SPARKLES = [
  { offset: -8, y: -2, delay: '0s', size: 2.5, color: '#FEF08A' },
  { offset: -14, y: 2.5, delay: '0.12s', size: 2, color: '#BAE6FD' },
  { offset: -20, y: -1.5, delay: '0.24s', size: 2, color: '#A5B4FC' },
  { offset: -27, y: 2, delay: '0.35s', size: 1.5, color: '#E0F2FE' },
  { offset: -34, y: 0, delay: '0.44s', size: 1.5, color: '#818CF8' },
];

export default function ScrollProgressBar() {
  const trailRef = useRef<HTMLDivElement>(null);
  const headWrapRef = useRef<HTMLDivElement>(null);
  const [altitudeLabel, setAltitudeLabel] = useState<string>(ALTITUDE_BANDS[0].label);
  const [isScrolling, setIsScrolling] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let targetPct = 0;
    let currentPct = 0;
    let lastBandLabel = ALTITUDE_BANDS[0].label;
    let rafId = 0;
    let scrollIdleTimer = 0;

    const readTargetPct = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      return Math.max(0, Math.min(100, (window.scrollY / maxScroll) * 100));
    };

    const applyDom = (pct: number) => {
      const clamped = Math.max(0, Math.min(100, pct));
      if (trailRef.current) {
        trailRef.current.style.width = `${clamped.toFixed(3)}%`;
      }
      if (headWrapRef.current) {
        headWrapRef.current.style.left = `${clamped.toFixed(3)}%`;
        headWrapRef.current.style.opacity = clamped > 0.4 ? '1' : '0';
      }
      const nextLabel = getAltitudeLabel(clamped);
      if (nextLabel !== lastBandLabel) {
        lastBandLabel = nextLabel;
        setAltitudeLabel(nextLabel);
      }
    };

    const tick = () => {
      rafId = 0;
      if (reduceMotion) {
        currentPct = targetPct;
        applyDom(currentPct);
        return;
      }

      const diff = targetPct - currentPct;
      if (Math.abs(diff) < 0.04) {
        currentPct = targetPct;
        applyDom(currentPct);
        return;
      }

      currentPct += diff * 0.22;
      applyDom(currentPct);
      rafId = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      targetPct = readTargetPct();
      setIsScrolling(true);
      window.clearTimeout(scrollIdleTimer);
      scrollIdleTimer = window.setTimeout(() => setIsScrolling(false), 320);

      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    targetPct = readTargetPct();
    currentPct = targetPct;
    applyDom(currentPct);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.clearTimeout(scrollIdleTimer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <>
      {/* Top 4px Shooting Star Scroll Progress Bar (z-index: 50) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50 h-[4px] w-full"
      >
        {/* Tapered Comet Trail */}
        <div
          ref={trailRef}
          style={{
            width: '0%',
            height: '3px',
            background:
              'linear-gradient(90deg, rgba(99, 102, 241, 0) 0%, rgba(99, 102, 241, 0.58) 45%, rgba(56, 189, 248, 0.92) 82%, rgba(254, 249, 195, 0.98) 97%, #ffffff 100%)',
            boxShadow: '0 0 8px rgba(56, 189, 248, 0.45)',
          }}
          className="relative rounded-r-full"
        />

        {/* Leading Shooting Star Core + Trailing Micro-Sparkles */}
        <div
          ref={headWrapRef}
          style={{
            left: '0%',
            top: '1.5px',
            opacity: 0,
            transform: 'translate(-50%, -50%)',
            transition: 'opacity 180ms ease',
          }}
          className="absolute"
        >
          {/* 8px radial flare star core */}
          <span
            style={{
              width: '8px',
              height: '8px',
              background:
                'radial-gradient(circle, #ffffff 0%, #fef9c3 45%, #38bdf8 80%, rgba(56, 189, 248, 0) 100%)',
              boxShadow: '0 0 12px 3px rgba(186, 230, 253, 0.9)',
            }}
            className="block rounded-full"
          />

          {/* 5 tiny trailing micro-sparkles active while scrolling */}
          <div
            style={{
              opacity: isScrolling ? 1 : 0,
              transition: 'opacity 220ms ease',
            }}
            className="pointer-events-none absolute top-1/2 left-1/2"
          >
            {SPARKLES.map((s, i) => (
              <span
                key={i}
                style={
                  {
                    left: `${s.offset}px`,
                    top: `${s.y}px`,
                    width: `${s.size}px`,
                    height: `${s.size}px`,
                    backgroundColor: s.color,
                    boxShadow: `0 0 5px ${s.color}`,
                    animationDelay: s.delay,
                    '--sy': `${s.y >= 0 ? 3 : -3}px`,
                  } as React.CSSProperties
                }
                className="shooting-sparkle absolute rounded-full"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Compact Altitude Readout Badge tucked cleanly in top-right beneath top bar/navbar */}
      <div
        aria-live="polite"
        aria-label="Current atmospheric ascent altitude"
        className="pointer-events-none fixed top-[74px] right-3 z-30 inline-flex max-w-[calc(100vw-24px)] items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/88 px-2.5 py-1 font-mono text-[10px] leading-none font-medium text-slate-800 shadow-sm backdrop-blur-[8px] transition-colors sm:right-5 sm:px-3 dark:border-white/[0.12] dark:bg-[#0a0e18]/78 dark:text-slate-200"
      >
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400 shadow-[0_0_6px_rgba(56,189,248,0.9)]"
        />
        <span className="truncate tabular-nums">{altitudeLabel}</span>
      </div>
    </>
  );
}
