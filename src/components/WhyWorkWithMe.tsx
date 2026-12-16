import { motion } from 'motion/react';
import { whyWorkWithMeData } from '../data.js';

export default function WhyWorkWithMe() {
  if (!whyWorkWithMeData.points || whyWorkWithMeData.points.length === 0) {
    return null;
  }

  return (
    <section
      id="why-work-with-me"
      className="portfolio-section overflow-hidden border-b border-slate-200/80 bg-slate-50/75 transition-colors duration-300 dark:border-slate-800/80 dark:bg-[#131823]"
    >
      <div className="portfolio-container">
        <motion.div
          initial={{ opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="section-header max-w-2xl"
        >
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            {whyWorkWithMeData.heading}
          </h2>
          <p className="mt-2.5 text-sm text-slate-600 sm:text-base dark:text-slate-300">
            {whyWorkWithMeData.subheading}
          </p>
        </motion.div>

        <div className="card-grid-3">
          {whyWorkWithMeData.points.map((point, idx) => (
            <motion.div
              key={point.id}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card equal-card rounded-2xl border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_20px_30px_-12px_rgba(108,99,255,0.2)] dark:border-white/[0.08] dark:bg-[#0b0f19]/78"
            >
              <div>
                <span className="font-mono text-sm font-bold text-[#6c63ff] tabular-nums dark:text-[#a8a2ff]">
                  {point.index}
                </span>
                <h3 className="mt-2.5 text-lg font-bold leading-snug text-slate-900 dark:text-white">
                  {point.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {point.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
