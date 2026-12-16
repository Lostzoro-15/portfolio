import { useState } from 'react';
import { studiedAtData } from '../data.js';

export default function StudiedAtStrip() {
  const [brokenLogos, setBrokenLogos] = useState<Record<string, boolean>>({});

  if (!studiedAtData.items || studiedAtData.items.length === 0) {
    return null;
  }

  return (
    <section
      aria-label={studiedAtData.label}
      className="border-b border-slate-200/80 bg-white py-6 transition-colors duration-300 dark:border-slate-800/80 dark:bg-[#171c28]"
    >
      <div className="portfolio-container flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <span className="text-xs font-semibold text-slate-500 whitespace-nowrap dark:text-slate-200">
          {studiedAtData.label}
        </span>

        <div className="flex flex-wrap items-center gap-6 sm:gap-10">
          {studiedAtData.items.map((inst: { id: string; name: string; shortCode: string; logoUrl?: string }) => {
            const hasLogo = Boolean(inst.logoUrl) && !brokenLogos[inst.id];
            return (
              <div
                key={inst.id}
                className="group flex items-center gap-3 text-slate-600 opacity-95 transition-all duration-300 hover:text-[#603cba] hover:opacity-100 dark:text-slate-200 dark:hover:text-[#d0cbff]"
              >
                {hasLogo ? (
                  <img
                    src={inst.logoUrl}
                    alt={`${inst.name} logo`}
                    width={44}
                    height={44}
                    loading="lazy"
                    decoding="async"
                    onError={() =>
                      setBrokenLogos((prev) => ({ ...prev, [inst.id]: true }))
                    }
                    className="h-11 w-11 rounded-full bg-white object-contain ring-1 ring-slate-200 dark:ring-slate-600"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 font-mono text-xs font-bold text-slate-600 transition-colors duration-300 group-hover:border-[#6c63ff]/50 group-hover:bg-[#6c63ff]/10 group-hover:text-[#603cba] dark:border-slate-700 dark:bg-[#1d2333] dark:text-slate-300 dark:group-hover:border-[#8e88ff]/50 dark:group-hover:text-[#b4afff]"
                  >
                    {inst.shortCode}
                  </span>
                )}
                <span className="text-sm font-semibold tracking-tight">
                  {inst.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}