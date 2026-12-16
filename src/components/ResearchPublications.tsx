import { ArrowUpRight, BookOpen, FileText } from 'lucide-react';
import { motion } from 'motion/react';
import { researchData } from '../data.js';
import { trackSpotlight } from './spotlight';

export default function ResearchPublications() {
  if (!researchData.items || researchData.items.length === 0) {
    return null;
  }

  return (
    <section
      id="research"
      className="portfolio-section overflow-hidden border-b border-slate-200/80 bg-slate-50/75 transition-colors duration-300 dark:border-slate-800/80 dark:bg-[#131823]"
    >
      <div className="portfolio-container">
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="section-header"
        >
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            {researchData.heading}
          </h2>
          <p className="mt-2.5 text-sm text-slate-600 sm:text-base dark:text-slate-300">
            {researchData.subheading}
          </p>
        </motion.div>

        <div className="card-grid-2">
          {researchData.items.map((item, idx) => {
            const isBook = item.type.includes('Book');
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                onPointerMove={trackSpotlight}
                className="spotlight-card equal-card rounded-2xl border border-slate-200 bg-white shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#6c63ff]/40 hover:shadow-[0_20px_30px_-12px_rgba(108,99,255,0.2)] dark:border-slate-800 dark:bg-[#1d2333] dark:hover:border-[#8e88ff]/40"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-semibold text-[#603cba] dark:text-[#b4afff]">
                        {item.type}
                      </span>
                      {item.year && (
                        <>
                          <span aria-hidden="true" className="text-slate-400">
                            ·
                          </span>
                          <span className="text-slate-500 dark:text-slate-400">
                            {item.year}
                          </span>
                        </>
                      )}
                    </div>

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#6c63ff]/12 text-[#603cba] dark:bg-[#6c63ff]/20 dark:text-[#a8a2ff]">
                      {isBook ? (
                        <BookOpen className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <FileText className="h-5 w-5" aria-hidden="true" />
                      )}
                    </div>
                  </div>

                  <h3 className="mt-4 text-lg font-bold leading-snug text-slate-900 sm:text-xl dark:text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                  {item.doi ? (
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      DOI: {item.doi}
                    </span>
                  ) : (
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {item.referenceLabel || 'Academic research'}
                    </span>
                  )}

                  {(item.linkLabel && item.linkUrl) || (item.secondaryLinkLabel && item.secondaryLinkUrl) ? (
                    <div className="flex flex-wrap items-center gap-2">
                      {item.secondaryLinkLabel && item.secondaryLinkUrl && (
                        <a
                          href={item.secondaryLinkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="icon-label min-h-[44px] justify-center rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-all duration-200 hover:border-[#6c63ff]/50 hover:text-[#603cba] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6c63ff] whitespace-nowrap dark:border-white/[0.12] dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-[#8e88ff]/50 dark:hover:text-white"
                        >
                          <span>{item.secondaryLinkLabel}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      )}
                      {item.linkLabel && item.linkUrl && (
                        <a
                          href={item.linkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="icon-label min-h-[44px] justify-center rounded-xl bg-[#6c63ff] px-4 py-2 text-xs font-semibold text-white transition-all duration-200 hover:scale-[1.02] hover:bg-[#603cba] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6c63ff] whitespace-nowrap"
                        >
                          <span>{item.linkLabel}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  ) : null}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
