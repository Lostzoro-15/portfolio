import { ArrowUpRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef } from 'react';
import { projectsData } from '../data.js';

export type ProjectRecord = (typeof projectsData.items)[number];

interface CaseStudyModalProps {
  project: ProjectRecord | null;
  onClose: () => void;
}

export default function CaseStudyModal({
  project,
  onClose,
}: CaseStudyModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 10);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => el.offsetParent !== null);

        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey) {
          if (document.activeElement === first || !dialogRef.current.contains(document.activeElement)) {
            event.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !dialogRef.current.contains(document.activeElement)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
      previouslyFocused?.focus();
    };
  }, [project, onClose]);

  const sections = project
    ? [
        {
          key: 'overview',
          label: projectsData.modalLabels.overview,
          value: project.caseStudy?.overview,
        },
        {
          key: 'problem',
          label: projectsData.modalLabels.problem,
          value: project.caseStudy?.problem,
        },
        {
          key: 'objective',
          label: projectsData.modalLabels.objective,
          value: project.caseStudy?.objective,
        },
        {
          key: 'approach',
          label: projectsData.modalLabels.approach,
          value: project.caseStudy?.approach,
        },
        {
          key: 'outcomes',
          label: projectsData.modalLabels.outcomes,
          value: project.caseStudy?.outcomes,
        },
        {
          key: 'lessonsLearned',
          label: projectsData.modalLabels.lessonsLearned,
          value: project.caseStudy?.lessonsLearned,
        },
      ].filter((item) => Boolean(item.value && item.value.trim().length > 0))
    : [];

  const toolsList =
    project?.caseStudy?.tools && project.caseStudy.tools.length > 0
      ? project.caseStudy.tools
      : project?.tech ?? [];

  const links = (project?.caseStudy?.links ?? []) as Array<{
    label: string;
    href: string;
  }>;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="case-study-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            ref={dialogRef}
            key={project.id}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-modal-title"
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl backdrop-blur-[10px] sm:p-8 dark:border-white/[0.12] dark:bg-[#0a0e18]/92"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-700">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-semibold text-[#603cba] dark:text-[#b4afff]">
                    {project.projectType}
                  </span>
                  <span aria-hidden="true" className="text-slate-400">
                    ·
                  </span>
                  <span className="text-slate-500 dark:text-slate-400">
                    {project.tag}
                  </span>
                </div>
                <h3
                  id="case-study-modal-title"
                  className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 dark:text-white"
                >
                  {project.title}
                </h3>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label={projectsData.closeModalLabel}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6c63ff] dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {sections.length > 0 && (
              <dl className="mt-5 space-y-4 divide-y divide-slate-100 dark:divide-slate-800">
                {sections.map((section, idx) => (
                  <div key={section.key} className={idx > 0 ? 'pt-4' : ''}>
                    <dt className="text-xs font-bold tracking-wide text-[#603cba] dark:text-[#b4afff]">
                      {section.label}
                    </dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                      {section.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            {toolsList.length > 0 && (
              <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
                <h4 className="text-xs font-bold tracking-wide text-slate-500 dark:text-slate-400">
                  {projectsData.modalLabels.tools}
                </h4>
                <p className="mt-1.5 text-sm font-medium text-slate-700 dark:text-slate-200">
                  {toolsList.join(' · ')}
                </p>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 dark:border-slate-700">
              {links.length > 0 ? (
                <div className="flex flex-wrap items-center gap-2.5">
                  {links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#6c63ff] px-4 py-2 text-xs font-semibold text-white transition-all duration-200 hover:scale-[1.02] hover:bg-[#603cba] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6c63ff] whitespace-nowrap"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              ) : (
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {project.projectType}
                </span>
              )}

              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[40px] items-center rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6c63ff] whitespace-nowrap dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {projectsData.closeModalLabel}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
