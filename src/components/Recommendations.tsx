import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { recommendationsData } from '../data.js';

interface RecommendationItem {
  id: string;
  name: string;
  role: string;
  quote: string;
}

export default function Recommendations() {
  const items = recommendationsData.items as RecommendationItem[];
  const [activeIndex, setActiveIndex] = useState(0);

  if (!items || items.length === 0) {
    return null;
  }

  const current = items[activeIndex % items.length];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  return (
    <section
      id="recommendations"
      className="portfolio-section overflow-hidden border-b border-slate-200/80 bg-white transition-colors duration-300 dark:border-slate-800/80 dark:bg-[#171c28]"
    >
      <div className="portfolio-container">
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="section-header flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              {recommendationsData.heading}
            </h2>
            <p className="mt-2.5 text-sm text-slate-600 sm:text-base dark:text-slate-300">
              {recommendationsData.subheading}
            </p>
          </div>

          {items.length > 1 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={recommendationsData.prevLabel}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:border-[#6c63ff] hover:text-[#603cba] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6c63ff] dark:border-slate-700 dark:bg-[#1d2333] dark:text-slate-200"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={recommendationsData.nextLabel}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:border-[#6c63ff] hover:text-[#603cba] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6c63ff] dark:border-slate-700 dark:bg-[#1d2333] dark:text-slate-200"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </motion.div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 dark:border-slate-800 dark:bg-[#1d2333]">
          <Quote className="h-6 w-6 text-[#6c63ff] dark:text-[#a8a2ff]" aria-hidden="true" />
          <blockquote className="mt-4 text-base leading-relaxed text-slate-700 sm:text-lg dark:text-slate-200">
            “{current.quote}”
          </blockquote>
          <div className="mt-5 flex items-center justify-between gap-4 border-t border-slate-200/80 pt-4 dark:border-slate-700/80">
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                {current.name}
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-400">
                {current.role}
              </div>
            </div>
            {items.length > 1 && (
              <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                {activeIndex + 1} / {items.length}
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
