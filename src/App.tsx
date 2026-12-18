import { useEffect, useRef, useState } from 'react';
import { AmbientStage } from './components/AmbientStage';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ManifestoSection } from './components/ManifestoSection';
import { DemoFrameSection } from './components/DemoFrameSection';
import { ProductsChaptersSection } from './components/ProductsChaptersSection';
import { OriginLightSection } from './components/OriginLightSection';
import { CasesIndexSection } from './components/CasesIndexSection';
import { ScopeSection } from './components/ScopeSection';
import { FooterContactSection } from './components/FooterContactSection';

const SECTION_IDS = [
  'inicio',
  'manifesto',
  'sob-medida',
  'produtos',
  'origem',
  'cases',
  'solucoes',
  'contato',
] as const;

const NAV_MAP: Record<string, string> = {
  inicio: 'sob-medida',
  manifesto: 'sob-medida',
  'sob-medida': 'sob-medida',
  produtos: 'produtos',
  origem: 'produtos',
  cases: 'cases',
  solucoes: 'cases',
  contato: 'contato',
};

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('inicio');
  const [isLightTheme, setIsLightTheme] = useState(false);
  const [selectedTier, setSelectedTier] = useState<1 | 2 | 3>(2);
  const visibleRef = useRef<Set<string>>(new Set(['inicio']));

  useEffect(() => {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleRef.current.add(entry.target.id);
          } else {
            visibleRef.current.delete(entry.target.id);
          }
        }

        let chosen = 'inicio';
        for (const id of SECTION_IDS) {
          if (visibleRef.current.has(id)) {
            chosen = id;
          }
        }
        setActiveSection(chosen);
      },
      { rootMargin: '-30% 0px -30% 0px', threshold: 0 }
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    }

    const originEl = document.getElementById('origem');
    const lightObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsLightTheme(entry.isIntersecting);
        }
      },
      { rootMargin: '-48px 0px -92% 0px', threshold: 0 }
    );

    if (originEl) {
      lightObserver.observe(originEl);
    }

    return () => {
      sectionObserver.disconnect();
      lightObserver.disconnect();
    };
  }, []);

  return (
    <>
      <AmbientStage activeSection={activeSection} isLightTheme={isLightTheme} />

      <Navbar
        activeSection={activeSection === 'inicio' ? '' : (NAV_MAP[activeSection] ?? '')}
        isLightTheme={isLightTheme}
      />

      <main id="main-content" className="site-main">
        <HeroSection />
        <ManifestoSection />
        <DemoFrameSection />
        <ProductsChaptersSection />
        <OriginLightSection />
        <CasesIndexSection />
        <ScopeSection selectedTier={selectedTier} onTierChange={setSelectedTier} />
      </main>

      <FooterContactSection />
    </>
  );
}
