import { motion } from 'motion/react';
import { aboutData } from '../data.js';
import { trackSpotlight } from './spotlight';

export default function AboutSection() {
  return (
    <section
      id="about"
      className="portfolio-section overflow-hidden border-b border-slate-200/80 bg-white transition-colors duration-300 dark:border-slate-800/80 dark:bg-[#171c28]"
    >
      <div className="portfolio-container">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="section-header"
        >
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            {aboutData.heading}
          </h2>
          <p className="mt-2.5 max-w-2xl text-sm font-medium text-[#603cba] sm:text-base dark:text-[#b4afff]">
            {aboutData.subheading}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="space-y-4 text-sm leading-[1.75] text-slate-600 sm:text-base dark:text-slate-300">
              {aboutData.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between gap-4 lg:col-span-5"
          >
            {aboutData.focusAreas.map((area, index) => (
              <div
                key={area.id}
                onPointerMove={trackSpotlight}
                className="spotlight-card rounded-2xl border border-slate-200 bg-slate-50/75 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#6c63ff]/40 dark:border-slate-800 dark:bg-[#1d2333] dark:hover:border-[#8e88ff]/40"
              >
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs font-bold text-[#6c63ff] tabular-nums dark:text-[#a8a2ff]">
                    0{index + 1}.
                  </span>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {area.title}
                  </h3>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {area.detail}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
