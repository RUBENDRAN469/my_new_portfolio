import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import ProjectsList from './components/ProjectsList.jsx';
import AboutSection from './components/AboutSection.jsx';
import JourneySection from './components/JourneySection.jsx';
import ConnectSection from './components/ConnectSection.jsx';
import SignatureFooter from './components/SignatureFooter.jsx';
import PaintProgressBar from './components/PaintProgressBar.jsx';
import BackToTop from './components/BackToTop.jsx';
import {
  createPaintingEngine,
  TOTAL_PAINT_LAYERS,
} from './animations/paintingEngine.js';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const rootRef = useRef(null);
  const lenisRef = useRef(null);
  const engineRef = useRef(null);

  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  const [activeSection, setActiveSection] = useState('');

  const [progress, setProgress] = useState({
    activeBrushes: 0,
    completedLayers: 0,
    totalLayers: TOTAL_PAINT_LAYERS,
  });

  // Track active section in viewport for navigation state
  useEffect(() => {
    const ids = ['top', 'projects', 'about', 'journey', 'contact'];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id === 'top' ? '' : entry.target.id);
          }
        });
      },
      { rootMargin: '-32% 0px -52% 0px', threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Track prefers-reduced-motion changes live
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Initialize Lenis smooth scroll synchronized with GSAP ScrollTrigger
  useEffect(() => {
    if (reducedMotion) return undefined;

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);
    const rafCallback = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(rafCallback);
    gsap.ticker.lagSmoothing(0);

    // Refresh ScrollTrigger measurements once web fonts finish loading
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
      });
    }

    return () => {
      gsap.ticker.remove(rafCallback);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  // Initialize SVG Paintbrush Painting Engine before first paint to prevent FOUC
  useLayoutEffect(() => {
    if (!rootRef.current) return undefined;

    const engine = createPaintingEngine(rootRef.current, {
      reducedMotion,
      onProgress: (next) => {
        setProgress((prev) =>
          prev.activeBrushes === next.activeBrushes &&
          prev.completedLayers === next.completedLayers &&
          prev.totalLayers === next.totalLayers
            ? prev
            : next
        );
      },
    });

    engineRef.current = engine;

    return () => {
      engine.destroy();
      engineRef.current = null;
    };
  }, [reducedMotion]);

  const handleNavigate = useCallback((href) => {
    const target = href === '#top' ? 0 : document.querySelector(href);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target ?? 0, { duration: 1.0 });
    } else if (typeof target === 'number') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      target?.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleReplay = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    engineRef.current?.replay();
  }, []);

  return (
    <div ref={rootRef} className="bg-dotted min-h-screen overflow-x-clip pb-20">
      <a
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          handleNavigate('#main-content');
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#790B13] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#FFF0DC] focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Navbar onNavigate={handleNavigate} activeSection={activeSection} />

      <main id="main-content">
        {/* Above-the-fold Hero Shell */}
        <div className="flex min-h-[calc(100vh-76px)] flex-col">
          <Hero onNavigate={handleNavigate} />
        </div>

        {/* Projects, About, Journey & Contact Sections */}
        <div className="mx-auto mt-6 w-full max-w-[1440px] px-4 sm:px-8 md:px-10 lg:px-12">
          <ProjectsList reducedMotion={reducedMotion} />
          <AboutSection />
          <JourneySection />
          <ConnectSection />
        </div>
      </main>

      <SignatureFooter />

      {/* Floating Animation Progress Bar & Back to Top */}
      <PaintProgressBar
        activeBrushes={progress.activeBrushes}
        completedLayers={progress.completedLayers}
        totalLayers={progress.totalLayers}
        reducedMotion={reducedMotion}
        onReplay={handleReplay}
      />
      <BackToTop onScrollTop={() => handleNavigate('#top')} />
    </div>
  );
}
