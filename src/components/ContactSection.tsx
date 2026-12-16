import { ArrowUpRight, Check, Copy, Download, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { contactData, siteMeta } from '../data.js';
import { ContactEnvelopeIllustration } from './Illustrations';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactData.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <section
      id="contact"
      className="portfolio-section overflow-hidden border-b border-slate-200/80 bg-slate-50/75 transition-colors duration-300 dark:border-slate-800/80 dark:bg-[#131823]"
    >
      <div className="portfolio-container">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="section-header mb-6">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                {contactData.headingPrefix}
              </h2>

              <p className="mt-2.5 max-w-[62ch] text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                {contactData.subheading}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${contactData.email}`}
                className="glass-card icon-label min-h-[44px] max-w-full rounded-xl border border-slate-200 bg-white px-4 py-2 font-mono text-xs font-medium text-[#603cba] shadow-xs transition-colors hover:border-[#6c63ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6c63ff] sm:text-sm dark:border-white/[0.12] dark:bg-[#0a0e18]/82 dark:text-[#b4afff] dark:hover:border-[#8e88ff]"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{contactData.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="glass-card icon-label min-h-[44px] rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 shadow-xs transition-all duration-200 hover:border-[#6c63ff] hover:text-[#603cba] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6c63ff] whitespace-nowrap dark:border-white/[0.12] dark:bg-[#0a0e18]/82 dark:text-slate-100 dark:hover:border-[#8e88ff]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#6c63ff]" aria-hidden="true" />
                    <span>{contactData.copiedButtonLabel}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{contactData.copyButtonLabel}</span>
                  </>
                )}
              </button>
            </div>

            {contactData.responseTimeNote && (
              <p className="mt-3 text-xs font-medium text-slate-500 dark:text-slate-400">
                {contactData.responseTimeNote}
              </p>
            )}

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={siteMeta.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card icon-label min-h-[44px] rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#6c63ff] hover:text-[#603cba] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6c63ff] whitespace-nowrap dark:border-white/[0.12] dark:bg-[#0a0e18]/82 dark:text-slate-100 dark:hover:border-[#8e88ff] dark:hover:text-[#b4afff]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={siteMeta.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card icon-label min-h-[44px] rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#6c63ff] hover:text-[#603cba] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6c63ff] whitespace-nowrap dark:border-white/[0.12] dark:bg-[#0a0e18]/82 dark:text-slate-100 dark:hover:border-[#8e88ff] dark:hover:text-[#b4afff]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={contactData.resumeUrl}
                download={contactData.resumeFileName}
                className="btn-shine icon-label min-h-[44px] rounded-xl bg-[#6c63ff] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#603cba] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6c63ff] whitespace-nowrap"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{contactData.resumeButtonLabel}</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <ContactEnvelopeIllustration alt={contactData.illustrationAlt} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
