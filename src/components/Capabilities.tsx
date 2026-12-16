import { BarChart3, Briefcase, Code2, Cpu, GraduationCap } from 'lucide-react';
import type { ComponentType } from 'react';
import { motion } from 'motion/react';
import { capabilitiesData } from '../data.js';
import { trackSpotlight } from './spotlight';

const iconMap: Record<string, ComponentType<{ className?: string }>> = {
  'business-analytics': BarChart3,
  'operations-management': Briefcase,
  technology: Code2,
  'business-tools': Cpu,
};

export default function Capabilities() {
  if (!capabilitiesData.groups || capabilitiesData.groups.length === 0) {
    return null;
  }

  return (
    <section
      id="capabilities"
      className="portfolio-section overflow-hidden border-b border-slate-200/80 transition-colors duration-300 dark:border-slate-800/80"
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
            {capabilitiesData.heading}
          </h2>
          <p className="mt-2.5 text-sm text-slate-600 sm:text-base dark:text-slate-300">
            {capabilitiesData.subheading}
          </p>
        </motion.div>

        <div className="card-grid-2">
          {capabilitiesData.groups.map((group, idx) => {
            const Icon = iconMap[group.id] ?? Code2;
            return (
              <motion.article
                key={group.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                onPointerMove={trackSpotlight}
                className="spotlight-card equal-card rounded-2xl border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_20px_30px_-12px_rgba(108,99,255,0.2)] dark:border-slate-800 dark:bg-[#1d2333]"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6c63ff]/12 text-[#603cba] dark:bg-[#6c63ff]/20 dark:text-[#a8a2ff]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                    {group.title}
                  </h3>
                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700 dark:border-slate-800 dark:text-slate-300">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 leading-snug">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6c63ff]/75 dark:bg-[#a8a2ff]/75"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>

        {capabilitiesData.coursework.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 border-t border-slate-200/80 pt-6 dark:border-slate-800/80"
          >
            <div className="icon-label text-sm font-bold text-slate-900 dark:text-white">
              <GraduationCap className="h-5 w-5 shrink-0 text-[#6c63ff] dark:text-[#a8a2ff]" aria-hidden="true" />
              <span>{capabilitiesData.courseworkLabel}</span>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {capabilitiesData.coursework.join(' · ')}
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
