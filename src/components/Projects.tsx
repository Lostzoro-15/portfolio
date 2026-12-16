import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { projectsData } from '../data.js';
import CaseStudyModal, { type ProjectRecord } from './CaseStudyModal';
import { trackSpotlight } from './spotlight';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<string>(projectsData.filters[0]);
  const [selectedProject, setSelectedProject] = useState<ProjectRecord | null>(null);

  if (!projectsData.items || projectsData.items.length === 0) {
    return null;
  }

  const visibleProjects =
    activeFilter === 'All'
      ? projectsData.items
      : projectsData.items.filter((project) => project.category === activeFilter);

  return (
    <section
      id="projects"
      className="portfolio-section overflow-hidden border-b border-slate-200/80 bg-white transition-colors duration-300 dark:border-slate-800/80 dark:bg-[#171c28]"
    >
      <div className="portfolio-container">
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="section-header flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              {projectsData.heading}
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-300">
              {projectsData.subheading}
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 p-1.5 backdrop-blur-[8px] dark:border-white/[0.08] dark:bg-[#0c101c]/72"
          >
            {projectsData.filters.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`min-h-[44px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6c63ff] sm:min-h-[38px] ${
                    isSelected
                      ? 'bg-[#6c63ff] text-white shadow-xs'
                      : 'text-slate-700 hover:text-[#603cba] dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </motion.div>

        {visibleProjects.length === 0 ? (
          <p className="mt-10 text-sm text-slate-600 dark:text-slate-400">
            {projectsData.emptyStateLabel}
          </p>
        ) : (
          <motion.div layout className="card-grid-2">
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, index) => {
                const isFullWidth = project.featured && activeFilter === 'All';
                return (
                  <motion.article
                    layout
                    key={project.id}
                    initial={{ opacity: 0, scale: 0.98, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97, y: 6 }}
                    transition={{
                      duration: 0.22,
                      delay: index * 0.02,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    onPointerMove={trackSpotlight}
                    className={`spotlight-card equal-card group rounded-2xl border border-slate-200 bg-white shadow-[0_10px_28px_-16px_rgba(0,0,0,0.12)] transition-all duration-200 hover:-translate-y-1 hover:border-[#6c63ff]/40 hover:shadow-[0_22px_32px_-12px_rgba(108,99,255,0.2)] dark:border-white/[0.08] dark:bg-[#0b0f19]/78 dark:shadow-[0_10px_28px_-16px_rgba(0,0,0,0.45)] dark:hover:border-[#8e88ff]/40 dark:hover:shadow-[0_22px_32px_-12px_rgba(108,99,255,0.25)] ${
                      isFullWidth ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-semibold text-[#603cba] dark:text-[#b4afff]">
                          {project.projectType}
                        </span>
                        <span aria-hidden="true" className="text-slate-400 dark:text-slate-500">
                          ·
                        </span>
                        <span className="font-medium text-slate-500 dark:text-slate-400">
                          {project.tag}
                        </span>
                      </div>

                      <h3 className="mt-2 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="rounded-md text-left transition-colors hover:text-[#603cba] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6c63ff] dark:hover:text-[#b4afff]"
                        >
                          {project.title}
                        </button>
                      </h3>

                      <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {project.summary}
                      </p>

                      {project.results && project.results.length > 0 && (
                        <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700 dark:border-slate-800 dark:text-slate-200">
                          {project.results.map((bullet) => (
                            <li key={bullet} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-0.5 text-sm font-bold text-[#6c63ff] dark:text-[#a8a2ff]"
                              >
                                •
                              </span>
                              <span className="leading-relaxed">{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="mt-6 flex flex-col justify-between gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center dark:border-slate-800">
                      <p className="text-xs font-medium leading-relaxed text-slate-500 dark:text-slate-400">
                        {project.tech.join(' · ')}
                      </p>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {project.caseStudy?.links?.map((link: { label: string; href: string }) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="icon-label min-h-[44px] justify-center rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-all duration-200 hover:border-[#6c63ff]/50 hover:text-[#603cba] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6c63ff] whitespace-nowrap dark:border-white/[0.12] dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-[#8e88ff]/50 dark:hover:text-white"
                          >
                            <span>{link.label.includes('PDF') ? 'Report PDF' : link.label}</span>
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          </a>
                        ))}

                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="icon-label min-h-[44px] justify-center rounded-xl bg-[#6c63ff] px-4 py-2 text-xs font-semibold text-white transition-all duration-200 hover:scale-[1.02] hover:bg-[#603cba] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6c63ff] whitespace-nowrap"
                        >
                          <span>{projectsData.inspectLabel}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
