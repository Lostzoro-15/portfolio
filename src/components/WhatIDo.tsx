import { BarChart3, Cpu, Kanban } from 'lucide-react';
import { motion } from 'motion/react';
import { whatIDoData } from '../data.js';
import { SkillsIllustration } from './Illustrations';

function CardIcon({ iconKey }: { iconKey: string }) {
  if (iconKey === 'kanban') {
    return <Kanban className="h-5 w-5" aria-hidden="true" />;
  }
  if (iconKey === 'chart') {
    return <BarChart3 className="h-5 w-5" aria-hidden="true" />;
  }
  return <Cpu className="h-5 w-5" aria-hidden="true" />;
}

export default function WhatIDo() {
  if (!whatIDoData.cards || whatIDoData.cards.length === 0) {
    return null;
  }

  return (
    <section
      id="what-i-do"
      className="portfolio-section overflow-hidden border-b border-slate-200/80 bg-white transition-colors duration-300 dark:border-slate-800/80 dark:bg-[#171c28]"
    >
      <div className="portfolio-container">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Alternating layout: Illustration on left */}
          <motion.div
            initial={{ opacity: 0, x: -36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="order-2 lg:order-1 lg:col-span-5"
          >
            <SkillsIllustration alt={whatIDoData.illustrationAlt} />
          </motion.div>

          {/* Cards & heading slide from right */}
          <motion.div
            initial={{ opacity: 0, x: 36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="order-1 lg:order-2 lg:col-span-7"
          >
            <div className="section-header">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                {whatIDoData.heading}
              </h2>
              <p className="mt-2.5 max-w-xl text-sm text-slate-600 sm:text-base dark:text-slate-300">
                {whatIDoData.subheading}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {whatIDoData.cards.map((card) => (
                <div
                  key={card.id}
                  className="glass-card flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_28px_-12px_rgba(108,99,255,0.18)] dark:border-white/[0.08] dark:bg-[#0b0f19]/78 dark:hover:bg-[#111629]/85"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#6c63ff]/12 text-[#603cba] dark:bg-[#6c63ff]/20 dark:text-[#a8a2ff]">
                    <CardIcon iconKey={card.iconKey} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {card.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
