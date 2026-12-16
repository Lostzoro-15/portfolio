import { footerData, siteMeta } from '../data.js';

export default function Footer() {
  return (
    <footer className="relative z-10 bg-white pt-8 pb-24 transition-colors duration-300 sm:pb-20 dark:bg-[#171c28]">
      <div className="portfolio-container flex flex-col items-center justify-between gap-3 text-center text-xs text-slate-500 sm:flex-row sm:text-left dark:text-slate-300">
        <p>
          {footerData.copyrightPrefix} {siteMeta.copyrightYear}{' '}
          <span className="font-semibold text-slate-700 dark:text-slate-200">
            {footerData.ownerName}
          </span>
        </p>
        <p>{footerData.tagline}</p>
      </div>
    </footer>
  );
}
