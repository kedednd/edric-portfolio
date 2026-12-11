import { useEffect, useState } from 'react';
import About from './components/About';
import BackToTop from './components/BackToTop';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Education from './components/Education';
import Experience from './components/Experience';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import Skills from './components/Skills';
import StatusBanner from './components/StatusBanner';
import WhatIDo from './components/WhatIDo';
import { NAV_LINKS, SITE_INFO } from './data/portfolio';
import { useActiveSection } from './hooks/useActiveSection';
import { useTheme } from './hooks/useTheme';
import { handleDownloadCv } from './utils/downloadCv';

const SECTION_IDS = NAV_LINKS.map((link) => link.id);

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const activeSection = useActiveSection(SECTION_IDS);
  const [cvStatus, setCvStatus] = useState(null);

  useEffect(() => {
    if (!cvStatus) return;
    const timer = setTimeout(() => setCvStatus(null), 5000);
    return () => clearTimeout(timer);
  }, [cvStatus]);

  const onDownloadCv = () => {
    handleDownloadCv(SITE_INFO.cvUrl, setCvStatus);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
        onDownloadCv={onDownloadCv}
      />

      <main className="flex-1">
        <Hero onDownloadCv={onDownloadCv} />
        <Projects />
        <WhatIDo />
        <About />
        <Skills />
        <Experience />
        <Education />
        <Certifications />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
      <StatusBanner status={cvStatus} onDismiss={() => setCvStatus(null)} />
    </div>
  );
}