import { useEffect, useState } from 'react';
import { sideNavSections } from '../data.js';

export default function SideDotNav() {
  const [renderedSections, setRenderedSections] = useState<typeof sideNavSections>([]);
  const [activeId, setActiveId] = useState<string>('top');

  useEffect(() => {
    const existing = sideNavSections.filter((sec) =>
      Boolean(document.getElementById(sec.id))
    );
    setRenderedSections(existing);

    if (existing.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.15, 0.4, 0.7],
      }
    );

    existing.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  if (renderedSections.length === 0) return null;

  return (
    <nav
      aria-label="Section progress navigation"
      className="fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
    >
      {renderedSections.map((section) => {
        const active = activeId === section.id;
        return (
          <a
            key={section.id}
            href={`#${section.id}`}
            aria-label={section.label}
            aria-current={active ? 'location' : undefined}
            className="group flex items-center gap-2.5 rounded-full py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6c63ff]"
          >
            <span
              className={`rounded-md bg-slate-900 px-2 py-0.5 text-[11px] font-medium text-white opacity-0 shadow-xs transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 dark:bg-slate-800 ${
                active ? 'text-[#c4bfff]' : ''
              }`}
            >
              {section.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-200 ${
                active
                  ? 'h-3 w-3 bg-[#6c63ff] ring-4 ring-[#6c63ff]/20'
                  : 'h-2 w-2 bg-slate-300 group-hover:scale-125 group-hover:bg-[#603cba] dark:bg-slate-600 dark:group-hover:bg-[#8e88ff]'
              }`}
            />
          </a>
        );
      })}
    </nav>
  );
}
