import { useEffect, useRef, useState } from 'react';
import { impactMetrics } from '../data.js';
import QuickFactsCard from './QuickFactsCard';

interface CountUpValueProps {
  prefix: string;
  target: number;
  suffix: string;
  decimals: number;
  active: boolean;
}

function CountUpValue({
  prefix,
  target,
  suffix,
  decimals,
  active,
}: CountUpValueProps) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!active) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setDisplayValue(target);
      return;
    }

    const duration = 1100;
    const startTime = performance.now();
    let frameId = 0;

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(target * eased);
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        setDisplayValue(target);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [active, target]);

  const formatted =
    decimals > 0
      ? displayValue.toFixed(decimals)
      : Math.round(displayValue).toString();

  return (
    <span className="font-bold tracking-tight text-slate-900 tabular-nums dark:text-white">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

export default function ImpactStrip() {
  const stripRef = useRef<HTMLElement | null>(null);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const node = stripRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setTriggered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="overview"
      ref={stripRef}
      aria-label="Impact numbers and quick facts"
      className="border-b border-slate-200/80 bg-slate-50/75 py-12 transition-colors duration-300 dark:border-slate-800/80 dark:bg-[#131823]"
    >
      <div className="portfolio-container">
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12 lg:gap-6">
          {impactMetrics && impactMetrics.length > 0 && (
            <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 sm:gap-5 lg:col-span-6 lg:gap-6">
              {impactMetrics.map((metric) => (
                <div
                  key={metric.id}
                  className="glass-card flex h-full flex-col justify-center rounded-2xl border border-slate-200/90 bg-white p-6 text-center shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_28px_-12px_rgba(108,99,255,0.2)] dark:border-white/[0.08] dark:bg-[#0b0f19]/78"
                >
                  <div className="text-3xl sm:text-4xl text-[#603cba] dark:text-[#b4afff]">
                    <CountUpValue
                      prefix={metric.prefix}
                      target={metric.target}
                      suffix={metric.suffix}
                      decimals={metric.decimals}
                      active={triggered}
                    />
                  </div>
                  <p className="mt-2 text-xs font-medium text-slate-600 sm:text-sm dark:text-slate-300">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div
            className={
              impactMetrics && impactMetrics.length > 0
                ? 'lg:col-span-6'
                : 'lg:col-span-12'
            }
          >
            <QuickFactsCard />
          </div>
        </div>
      </div>
    </section>
  );
}
