import { useEffect, useMemo } from 'react';
import { MotionConfig, motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import SiteNavbar from './components/layout/SiteNavbar';
import Footer from './components/layout/Footer';
import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';
import SkillsSection from './components/sections/SkillsSection';
import ProjectsSection from './components/sections/ProjectsSection';
import ExperienceEducationSection from './components/sections/ExperienceEducationSection';
import ContactSection from './components/sections/ContactSection';
import { NAV_LINKS } from './data/portfolioData';
import { useActiveSection } from './hooks/useActiveSection';

/**
 * Root portfolio layout with physics-based scroll progress indicator,
 * floating back-to-top button, and responsive Bootstrap sections.
 */
export default function App() {
  const sectionIds = useMemo(() => NAV_LINKS.map((link) => link.id), []);
  const { activeSection, scrolled } = useActiveSection(sectionIds);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', 'light');
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="portfolio-shell">
        <motion.div
          className="scroll-progress-bar"
          style={{ scaleX }}
          aria-hidden="true"
        />
        <motion.div
          className="ambient-orb ambient-orb-1"
          animate={{ x: [0, 24, 0], y: [0, 18, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          aria-hidden="true"
        />
        <motion.div
          className="ambient-orb ambient-orb-2"
          animate={{ x: [0, -22, 0], y: [0, -20, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          aria-hidden="true"
        />

        <SiteNavbar activeSection={activeSection} scrolled={scrolled} />

        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ExperienceEducationSection />
          <ContactSection />
        </main>

        <Footer />

        <AnimatePresence>
          {scrolled && (
            <motion.a
              href="#home"
              initial={{ opacity: 0, scale: 0.7, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.7, y: 20 }}
              whileHover={{ y: -4, scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 320, damping: 22 }}
              className="floating-top-btn text-decoration-none"
              aria-label="Scroll back to top"
              title="Back to top"
            >
              <i className="bi bi-arrow-up" aria-hidden="true" />
            </motion.a>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
