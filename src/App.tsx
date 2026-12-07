import React, { useMemo } from 'react';
import { About } from './components/About/About';
import { AnalyticsLab } from './components/AnalyticsLab/AnalyticsLab';
import { AskPortfolio } from './components/Assistant/AskPortfolio';
import { Certifications } from './components/Certifications/Certifications';
import { Contact } from './components/Contact/Contact';
import { Education } from './components/Education/Education';
import { Experience } from './components/Experience/Experience';
import { Footer } from './components/Footer';
import { GitHubSection } from './components/GitHub/GitHubSection';
import { Hero } from './components/Hero/Hero';
import { Navbar } from './components/Navbar/Navbar';
import { Projects } from './components/Projects/Projects';
import { ResumeSection } from './components/Resume/ResumeSection';
import { Skills } from './components/Skills/Skills';
import { useActiveSection } from './hooks/useActiveSection';
import { useMotionPrefs } from './hooks/useMotionPrefs';
import { useTheme } from './hooks/useTheme';

export const App: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const {
    animationsPaused,
    toggleAnimationsPaused,
    effectiveReducedMotion,
    shouldRender3D,
    toggleFallback3D,
    isMobileViewport,
  } = useMotionPrefs();

  const sectionIds = useMemo(
    () => [
      'home',
      'about',
      'experience',
      'skills',
      'projects',
      'analytics-lab',
      'education',
      'certifications',
      'github',
      'resume',
      'contact',
    ],
    []
  );

  const activeSection = useActiveSection(sectionIds);

  return (
    <div className="min-h-screen overflow-x-clip bg-slate-50 text-slate-900 dark:bg-[#050816] dark:text-[#F8FAFC]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-cyan-500 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-slate-950"
      >
        Skip to main content
      </a>

      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
        animationsPaused={animationsPaused}
        onToggleAnimations={toggleAnimationsPaused}
      />

      <main id="main-content">
        <Hero
          theme={theme}
          shouldRender3D={shouldRender3D}
          onToggle3D={toggleFallback3D}
          reducedMotion={effectiveReducedMotion}
          isMobileViewport={isMobileViewport}
        />

        <About reducedMotion={effectiveReducedMotion} />

        <Experience reducedMotion={effectiveReducedMotion} />

        <Skills
          theme={theme}
          shouldRender3D={shouldRender3D}
          onToggle3D={toggleFallback3D}
          reducedMotion={effectiveReducedMotion}
          isMobileViewport={isMobileViewport}
        />

        <Projects reducedMotion={effectiveReducedMotion} />

        <AnalyticsLab reducedMotion={effectiveReducedMotion} />

        <Education reducedMotion={effectiveReducedMotion} />

        <Certifications reducedMotion={effectiveReducedMotion} />

        <GitHubSection reducedMotion={effectiveReducedMotion} />

        <ResumeSection reducedMotion={effectiveReducedMotion} />

        <Contact reducedMotion={effectiveReducedMotion} />
      </main>

      <Footer />

      <AskPortfolio />
    </div>
  );
};

export default App;
