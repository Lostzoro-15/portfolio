import { motion } from 'motion/react';
import { useState } from 'react';
import { journeyData } from '../data.js';
import { JourneyIllustration } from './Illustrations';

export default function Journey() {
  const [brokenLogos, setBrokenLogos] = useState<Record<string, boolean>>({});

  if (!journeyData.items || journeyData.items.length === 0) {
    return null;
  }

  return (
    <section
      id="education"
      className="portfolio-section overflow-hidden border-b border-slate-200/80 bg-white transition-colors duration-300 dark:border-slate-800/80 dark:bg-[#171c28]"
    >
      <div className="portfolio-container">
        <div className="mb-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="section-header mb-0 lg:col-span-7"
          >
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              {journeyData.heading}
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-300">
              {journeyData.subheading}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:col-span-5 lg:flex lg:justify-end"
          >
            <div className="w-full max-w-[320px]">
              <JourneyIllustration alt={journeyData.illustrationAlt} />
            </div>
          </motion.div>
        </div>

        <div className="card-grid-2">
          {journeyData.items.map(
            (
              item: {
                id: string;
                type: string;
                period: string;
                role: string;
                organization: string;
                shortCode: string;
                logoUrl?: string;
                detail: string;
              },
              idx
            ) => {
              const hasLogo = Boolean(item.logoUrl) && !brokenLogos[item.id];
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="equal-card rounded-2xl border border-slate-200 bg-slate-50/75 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_28px_-12px_rgba(108,99,255,0.18)] dark:border-slate-800 dark:bg-[#1d2333] dark:hover:bg-[#22293b]"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-[#603cba] dark:text-[#b4afff]">
                        {item.type}
                      </span>
                      <span className="font-mono tabular-nums">{item.period}</span>
                    </div>

                    <div className="mt-3.5 flex items-center gap-3.5">
                      {hasLogo ? (
                        <img
                          src={item.logoUrl}
                          alt={`${item.organization} logo`}
                          width={44}
                          height={44}
                          loading="lazy"
                          decoding="async"
                          onError={() =>
                            setBrokenLogos((prev) => ({ ...prev, [item.id]: true }))
                          }
                          className="h-11 w-11 shrink-0 rounded-full bg-white object-contain ring-1 ring-slate-200 dark:ring-slate-600"
                        />
                      ) : (
                        <span
                          aria-hidden="true"
                          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white font-mono text-xs font-bold text-[#603cba] dark:border-slate-700 dark:bg-[#171c28] dark:text-[#b4afff]"
                        >
                          {item.shortCode}
                        </span>
                      )}
                      <div>
                        <h3 className="text-base font-bold leading-snug text-slate-900 sm:text-lg dark:text-white">
                          {item.role}
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-slate-700 dark:text-slate-300">
                          {item.organization}
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.detail}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-200/70 pt-3.5 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    <span className="font-mono font-semibold text-[#603cba] dark:text-[#b4afff]">
                      {item.shortCode}
                    </span>
                    <span className="font-mono tabular-nums">{item.period}</span>
                  </div>
                </motion.article>
              );
            }
          )}
        </div>
      </div>
    </section>
  );
}
