import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { ReactLenis } from "lenis/react";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import Philosophy from "./components/sections/Philosophy";
import ImageBanner from "./components/sections/ImageBanner";
import VisualGallery from "./components/sections/VisualGallery";
import EditorialStories from "./components/sections/EditorialStories";
import LandscapeFeature from "./components/sections/LandscapeFeature";
import CircularOrbitSection from "./components/sections/CircularOrbitSection";
import Manifesto from "./components/sections/Manifesto";
import ClosingSection from "./components/sections/ClosingSection";
import ParallaxSection from "./components/sections/ParallaxSection";
import SpotlightCanvas from "./components/spotlight/SpotlightCanvas";
import ScrollProgressBar from "./components/ui/ScrollProgressBar";
import PageLoader from "./components/loading/PageLoader";

function App() {
  const shouldReduceMotion = useReducedMotion();
  const lenisRef = useRef(null);
  const heroReadyRef = useRef(false);
  const documentReadyRef = useRef(false);
  const fontsReadyRef = useRef(false);
  const checkReadyRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasEntered, setHasEntered] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (document.documentElement.dataset.theme === "dark") return "dark";

    try {
      return localStorage.getItem("luma-field-theme") === "dark" ? "dark" : "light";
    } catch {
      return "light";
    }
  });

  const handleHeroReady = useCallback(() => {
    heroReadyRef.current = true;
    checkReadyRef.current?.();
  }, []);

  useEffect(() => {
    let disposed = false;
    let loadHandled = false;
    let releaseFrame = 0;

    const checkReady = () => {
      if (
        disposed ||
        !heroReadyRef.current ||
        !documentReadyRef.current ||
        !fontsReadyRef.current
      ) {
        return;
      }

      window.cancelAnimationFrame(releaseFrame);
      releaseFrame = window.requestAnimationFrame(() => {
        if (disposed) return;
        setHasEntered(true);
        setIsLoading(false);
      });
    };

    const handleDocumentLoad = () => {
      if (loadHandled) return;
      loadHandled = true;
      documentReadyRef.current = true;

      // Font readiness avoids shifting the hero after the loader exits.
      Promise.resolve(document.fonts?.ready)
        .catch(() => undefined)
        .then(() => {
          if (disposed) return;
          fontsReadyRef.current = true;
          checkReady();
        });
    };

    checkReadyRef.current = checkReady;
    window.addEventListener("load", handleDocumentLoad, { once: true });

    // Covers cached navigations where the load event fired before React mounted.
    if (document.readyState === "complete") {
      handleDocumentLoad();
    }

    return () => {
      disposed = true;
      window.cancelAnimationFrame(releaseFrame);
      window.removeEventListener("load", handleDocumentLoad);
      if (checkReadyRef.current === checkReady) checkReadyRef.current = null;
    };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#070907" : "#e9e7e0");

    try {
      localStorage.setItem("luma-field-theme", theme);
    } catch {
      // Theme switching still works for this session when storage is unavailable.
    }
  }, [theme]);

  const handleThemeToggle = () => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  };

  const page = (
    <div className="relative isolate min-h-screen overflow-clip bg-paper text-ink transition-colors duration-[360ms]">
      <Header theme={theme} onThemeToggle={handleThemeToggle} />
      <main id="main-content">
        <Hero onImageReady={handleHeroReady} entered={hasEntered} />
        <Philosophy />
        <ImageBanner />
        <VisualGallery />
        <EditorialStories />
        <LandscapeFeature />
        <CircularOrbitSection />
        <Manifesto />
        <ClosingSection />
        <ParallaxSection />
      </main>
      <Footer />
      {/* One renderer: ambient circular drift during loading, then live cursor control. */}
      <SpotlightCanvas theme={theme} mode={isLoading ? "ambient" : "pointer"} />
      {!isLoading && <ScrollProgressBar lenisRef={lenisRef} />}
      {!isLoading && (
        <div
          className="pointer-events-none fixed bottom-6 right-6 z-[71] flex items-center gap-2 font-mono text-[8px] tracking-[0.12em] text-ink-muted max-[559px]:hidden"
          aria-hidden="true"
        >
          <span className="size-1.5 rounded-full bg-accent" />
          MOVE TO REVEAL
        </div>
      )}
      <PageLoader visible={isLoading} reducedMotion={Boolean(shouldReduceMotion)} />
    </div>
  );

  if (shouldReduceMotion) return page;

  return (
    <ReactLenis
      ref={lenisRef}
      root
      options={{
        lerp: 0.085,
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 0.9,
      }}
    >
      {page}
    </ReactLenis>
  );
}

export default App;
