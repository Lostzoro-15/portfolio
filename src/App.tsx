import { MotionConfig } from 'motion/react';
import { useEffect, useState } from 'react';
import AboutSection from './components/AboutSection';
import Achievements from './components/Achievements';
import Capabilities from './components/Capabilities';
import Certifications from './components/Certifications';
import ContactSection from './components/ContactSection';
import CurrentlyStrip from './components/CurrentlyStrip';
import CursorGlow from './components/CursorGlow';
import Footer from './components/Footer';
import Hero from './components/Hero';
import ImpactStrip from './components/ImpactStrip';
import Journey from './components/Journey';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import Recommendations from './components/Recommendations';
import ResearchPublications from './components/ResearchPublications';
import ResumeSection from './components/ResumeSection';
import ScrollProgressBar from './components/ScrollProgressBar';
import ScrollToTopButton from './components/ScrollToTopButton';
import SideDotNav from './components/SideDotNav';
import SkyBackground from './components/SkyBackground';
import { SkyProvider } from './components/SkyContext';
import SplashScreen from './components/SplashScreen';
import StudiedAtStrip from './components/StudiedAtStrip';
import ToolkitKeyboard from './components/ToolkitKeyboard';
import WhatIDo from './components/WhatIDo';
import WhyWorkWithMe from './components/WhyWorkWithMe';
import { siteMeta } from './data.js';

const THEME_STORAGE_KEY = 'soham-portfolio-theme';

function readInitialTheme(): boolean {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'dark') return true;
    if (stored === 'light') return false;
    return true; // Preserve dark astronomical theme by default
  } catch {
    return true;
  }
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(readInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [isDark]);

  return (
    <MotionConfig reducedMotion="user">
      <SkyProvider>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-[#603cba] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white focus:shadow-lg focus:outline-none"
        >
          {siteMeta.skipToContentLabel}
        </a>
        <ScrollProgressBar />
        <CursorGlow />
        <SplashScreen />
        <SkyBackground />
        <div className="relative z-10 min-h-screen bg-transparent text-slate-900 transition-colors duration-300 dark:text-slate-100">
          <Navbar isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />
          <SideDotNav />
          <main id="main-content" className="relative z-10 overflow-x-clip">
            <Hero />
            <CurrentlyStrip />
            <AboutSection />
            <ImpactStrip />
            <StudiedAtStrip />
            <WhatIDo />
            <ToolkitKeyboard />
            <Capabilities />
            <Projects />
            <ResearchPublications />
            <Journey />
            <Achievements />
            <Certifications />
            <Recommendations />
            <WhyWorkWithMe />
            <ResumeSection />
            <ContactSection />
          </main>
          <Footer />
          <ScrollToTopButton />
        </div>
      </SkyProvider>
    </MotionConfig>
  );
}
