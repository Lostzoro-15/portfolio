import { ArrowUpRight, Award } from 'lucide-react';
import { motion } from 'motion/react';
import { certificationsData } from '../data.js';
import { trackSpotlight } from './spotlight';

interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  link?: string;
}

export default function Certifications() {
  const items = certificationsData.items as CertificationItem[];
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <section
      id="certifications"
      className="portfolio-section overflow-hidden border-b border-slate-200/80 bg-slate-50/75 transition-colors duration-300 dark:border-slate-800/80 dark:bg-[#131823]"
    >
      <div className="portfolio-container">
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="section-header"
        >
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            {certificationsData.heading}
          </h2>
          <p className="mt-2.5 text-sm text-slate-600 sm:text-base dark:text-slate-300">
            {certificationsData.subheading}
          </p>
        </motion.div>

        <div className="card-grid-2">
          {items.map((cert, idx) => {
            const hasValidLink = Boolean(cert.link && cert.link.trim().length > 0);
            return (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                onPointerMove={trackSpotlight}
                className="spotlight-card cert-card equal-card rounded-2xl border border-slate-200 bg-white/90 shadow-xs backdrop-blur-[10px] transition-all duration-200 hover:-translate-y-1 hover:border-indigo-500/45 hover:shadow-[0_20px_32px_-12px_rgba(99,102,241,0.28)] dark:border-white/10 dark:bg-[#0a0e18]/82 dark:hover:border-[rgba(99,102,241,0.45)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-medium text-[#603cba] tabular-nums dark:text-[#b4afff]">
                      {cert.issuer}
                      {cert.year ? ` · ${cert.year}` : ''}
                    </span>
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#6c63ff]/12 text-[#603cba] dark:bg-[#6c63ff]/20 dark:text-[#a8a2ff]">
                      <Award className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="mt-3 text-base font-bold leading-snug text-slate-900 sm:text-lg dark:text-white">
                    {cert.title}
                  </h3>
                </div>

                {hasValidLink && (
                  <div className="mt-6 flex items-center justify-start border-t border-slate-100 pt-4 dark:border-white/[0.08]">
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="icon-label min-h-[40px] justify-center rounded-xl bg-[#6c63ff] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-all duration-200 hover:scale-[1.03] hover:bg-[#603cba] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6c63ff] whitespace-nowrap"
                    >
                      <span>View Certificate</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
