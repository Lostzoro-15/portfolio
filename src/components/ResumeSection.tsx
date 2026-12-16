import { Download, Eye, FileText } from 'lucide-react';
import { motion } from 'motion/react';
import { resumeData } from '../data.js';

export default function ResumeSection() {
  return (
    <section
      id="resume"
      className="portfolio-section overflow-hidden border-b border-slate-200/80 bg-white transition-colors duration-300 dark:border-slate-800/80 dark:bg-[#171c28]"
    >
      <div className="portfolio-container">
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="glass-card flex flex-col justify-between gap-6 rounded-2xl border border-slate-200 bg-slate-50/75 p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_20px_30px_-12px_rgba(108,99,255,0.2)] sm:flex-row sm:items-center sm:p-8 dark:border-white/[0.08] dark:bg-[#0b0f19]/78"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#6c63ff]/12 text-[#603cba] dark:bg-[#6c63ff]/20 dark:text-[#a8a2ff]">
              <FileText className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <span className="text-xs font-semibold text-[#603cba] dark:text-[#a8a2ff]">
                {resumeData.heading}
              </span>
              <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
                {resumeData.title}
              </h2>
              <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {resumeData.description}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <a
              href={resumeData.url}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-label min-h-[44px] w-full justify-center rounded-xl border-2 border-[#6c63ff] bg-transparent px-5 py-2.5 text-sm font-semibold text-[#603cba] transition-all duration-200 hover:scale-[1.03] hover:bg-[#6c63ff] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6c63ff] whitespace-nowrap sm:w-auto dark:border-[#8e88ff] dark:text-[#b4afff] dark:hover:bg-[#6c63ff] dark:hover:text-white"
            >
              <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{resumeData.viewLabel}</span>
            </a>

            <a
              href={resumeData.url}
              download={resumeData.fileName}
              className="icon-label min-h-[44px] w-full justify-center rounded-xl bg-[#6c63ff] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:scale-[1.03] hover:bg-[#603cba] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6c63ff] whitespace-nowrap sm:w-auto"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{resumeData.downloadLabel}</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
