import { ArrowDownRight, Download } from 'lucide-react';
import { motion } from 'motion/react';
import { heroData } from '../data.js';
import AuroraBackground from './AuroraBackground';
import RotatingText from './RotatingText';
import SocialLinks from './SocialLinks';

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100svh-68px)] items-center overflow-hidden border-b border-slate-200/80 bg-transparent py-[clamp(48px,7vw,84px)] transition-colors duration-300 dark:border-white/[0.08]"
    >
      <AuroraBackground />
      <div className="portfolio-container relative">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="text-left lg:col-span-8"
          >
            <p className="text-xs font-semibold tracking-wide text-[#603cba] sm:text-sm dark:text-[#b4afff]">
              {heroData.kicker}
            </p>

            <h1 className="mt-3 max-w-2xl text-[clamp(2rem,8vw,3.5rem)] font-extrabold leading-[1.1] tracking-tight text-slate-900 dark:text-white">
              <span className="text-shimmer">{heroData.name}</span>
            </h1>

            <p className="mt-3 max-w-2xl text-xl font-bold leading-snug tracking-tight text-slate-800 sm:text-2xl dark:text-slate-100">
              {heroData.headline}
            </p>

            <p className="mt-3 min-h-[1.75rem] font-mono text-sm font-medium text-[#603cba] sm:text-base dark:text-[#a8a2ff]">
              <RotatingText roles={heroData.rotatingRoles} />
            </p>

            <p className="mt-4 max-w-[62ch] text-base leading-[1.7] text-slate-600 sm:text-lg dark:text-slate-300">
              {heroData.positioningLine}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={heroData.primaryCta.href}
                className="btn-shine icon-label min-h-[46px] w-full justify-center rounded-xl bg-[#6c63ff] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:scale-[1.02] hover:bg-[#603cba] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6c63ff] focus-visible:ring-offset-2 whitespace-nowrap shrink-0 sm:w-auto dark:focus-visible:ring-offset-[#080b14]"
              >
                <span>{heroData.primaryCta.label}</span>
                <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={heroData.secondaryCta.href}
                download={heroData.secondaryCta.downloadName}
                className="icon-label min-h-[46px] w-full justify-center rounded-xl border-2 border-[#6c63ff] bg-transparent px-6 py-3 text-sm font-semibold text-[#603cba] transition-all duration-200 hover:scale-[1.02] hover:bg-[#6c63ff] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6c63ff] focus-visible:ring-offset-2 whitespace-nowrap shrink-0 sm:w-auto dark:border-[#8e88ff] dark:bg-[#0a0e18]/55 dark:text-[#d0cbff] dark:backdrop-blur-[6px] dark:hover:bg-[#6c63ff] dark:hover:text-white dark:focus-visible:ring-offset-[#080b14]"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{heroData.secondaryCta.label}</span>
              </a>
            </div>

            <div className="mt-7">
              <SocialLinks items={heroData.socials} />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex justify-center lg:col-span-4 lg:justify-end"
          >
            <div className="glass-card relative w-full max-w-[190px] rounded-2xl border border-slate-200/90 bg-white/85 p-2 shadow-[0_20px_44px_-16px_rgba(108,99,255,0.25)] backdrop-blur-[10px] sm:max-w-[220px] lg:max-w-[240px] dark:border-white/[0.14] dark:bg-[#0a0e18]/80 dark:shadow-[0_24px_50px_-16px_rgba(0,0,0,0.65)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1 -z-10 rounded-[24px] bg-gradient-to-tr from-[#6c63ff]/25 via-sky-400/15 to-transparent blur-xl dark:from-[#6c63ff]/35 dark:via-sky-400/20"
              />
              <div className="overflow-hidden rounded-xl bg-slate-200 dark:bg-slate-900">
                <img
                  src={heroData.portraitUrl}
                  alt={heroData.portraitAlt}
                  className="aspect-square w-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
                  loading="eager"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
