import { currentlyStripData } from '../data.js';

export default function CurrentlyStrip() {
  if (!currentlyStripData.items || currentlyStripData.items.length === 0) {
    return null;
  }

  return (
    <section
      aria-label={currentlyStripData.label}
      className="border-b border-slate-200/80 bg-slate-50/90 py-3.5 transition-colors duration-300 dark:border-slate-800/80 dark:bg-[#131823]"
    >
      <div className="portfolio-container flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-5">
        <div className="inline-flex items-center gap-2 shrink-0">
          <span className="text-xs font-bold tracking-tight text-[#603cba] whitespace-nowrap dark:text-[#b4afff]">
            {currentlyStripData.label}
          </span>
        </div>

        <ul className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-700 dark:text-slate-200">
          {currentlyStripData.items.map((item, idx) => (
            <li key={item} className="flex items-center gap-3">
              {idx > 0 && (
                <span
                  aria-hidden="true"
                  className="hidden text-slate-300 sm:inline dark:text-slate-400"
                >
                  ·
                </span>
              )}
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
