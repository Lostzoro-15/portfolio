import { Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { navbarData, siteMeta } from '../data.js';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export default function Navbar({ isDark, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);
  const closeDrawerRef = useRef<HTMLButtonElement | null>(null);
  const openDrawerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navbarData.links.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries.length > 0) {
          setActiveId(visibleEntries[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeDrawerRef.current?.focus();
    }, 20);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        openDrawerRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [mobileOpen]);

  const closeDrawer = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 border-b backdrop-blur-[10px] transition-colors duration-300 ${
          scrolled
            ? 'border-slate-200/90 bg-white/88 dark:border-white/[0.12] dark:bg-[#0a0e18]/82'
            : 'border-slate-200/70 bg-white/80 dark:border-white/[0.12] dark:bg-[#0a0e18]/82'
        }`}
      >
        <div className="portfolio-container flex h-[68px] items-center justify-between gap-4">
          {/* Zone 1: Brand wordmark on left */}
          <a
            href="#top"
            className="inline-flex items-center gap-0.5 rounded-md px-1 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6c63ff]"
          >
            <span className="font-mono text-base font-semibold text-[#6c63ff] sm:text-lg">
              &lt;
            </span>
            <span className="font-signature text-2xl font-bold leading-none text-[#603cba] sm:text-3xl dark:text-white">
              {siteMeta.brandLogoText}
            </span>
            <span className="font-mono text-base font-semibold text-[#6c63ff] sm:text-lg">
              /&gt;
            </span>
          </a>

          {/* Zone 2: Nav links + controls on right */}
          <div className="flex items-center gap-5 lg:gap-7 shrink-0">
            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-6 lg:gap-7 md:flex"
            >
              {navbarData.links.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative py-1 text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:origin-left after:rounded-full after:bg-[#6c63ff] after:transition-transform after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6c63ff] ${
                      isActive
                        ? 'text-[#603cba] after:scale-x-100 dark:text-[#b4afff]'
                        : 'text-slate-700 after:scale-x-0 hover:text-[#603cba] hover:after:scale-x-100 dark:text-slate-200 dark:hover:text-[#b4afff]'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                role="switch"
                aria-checked={isDark}
                aria-label={
                  isDark
                    ? navbarData.themeToggleLabel.dark
                    : navbarData.themeToggleLabel.light
                }
                onClick={onToggleTheme}
                className="relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full border border-slate-200 bg-slate-100 p-1 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6c63ff] dark:border-slate-700 dark:bg-[#222a3d]"
              >
                <span
                  aria-hidden="true"
                  className={`flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#603cba] shadow-sm transition-transform duration-300 dark:bg-[#6c63ff] dark:text-white ${
                    isDark ? 'translate-x-6' : 'translate-x-0'
                  }`}
                >
                  {isDark ? (
                    <Moon className="h-3.5 w-3.5" />
                  ) : (
                    <Sun className="h-3.5 w-3.5" />
                  )}
                </span>
              </button>

              <button
                ref={openDrawerRef}
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-drawer"
                aria-label={navbarData.openMenuLabel}
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6c63ff] md:hidden dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeDrawer}
            className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs md:hidden"
          >
            <motion.aside
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-72 max-w-[82vw] flex-col justify-between border-l border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-800 dark:bg-[#171c28]"
            >
              <div>
                <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
                  <a
                    href="#top"
                    onClick={closeDrawer}
                    className="inline-flex items-center gap-0.5 whitespace-nowrap"
                  >
                    <span className="font-mono text-base font-semibold text-[#6c63ff]">
                      &lt;
                    </span>
                    <span className="font-signature text-2xl font-bold leading-none text-[#603cba] dark:text-white">
                      {siteMeta.brandLogoText}
                    </span>
                    <span className="font-mono text-base font-semibold text-[#6c63ff]">
                      /&gt;
                    </span>
                  </a>

                  <button
                    ref={closeDrawerRef}
                    type="button"
                    onClick={() => {
                      closeDrawer();
                      openDrawerRef.current?.focus();
                    }}
                    aria-label={navbarData.closeMenuLabel}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6c63ff] dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                <nav aria-label="Mobile drawer links" className="mt-5 flex flex-col gap-1.5">
                  {navbarData.links.map((link) => {
                    const isActive = activeId === link.id;
                    return (
                      <a
                        key={link.id}
                        href={`#${link.id}`}
                        onClick={closeDrawer}
                        className={`flex min-h-[44px] items-center rounded-xl px-4 text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6c63ff] ${
                          isActive
                            ? 'bg-[#6c63ff]/12 text-[#603cba] dark:bg-[#6c63ff]/20 dark:text-[#b4afff]'
                            : 'text-slate-700 hover:bg-slate-50 hover:text-[#603cba] dark:text-slate-200 dark:hover:bg-slate-800/80 dark:hover:text-[#b4afff]'
                        }`}
                      >
                        {link.label}
                      </a>
                    );
                  })}
                </nav>
              </div>

              <div className="border-t border-slate-200 pt-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                {siteMeta.ownerName}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
