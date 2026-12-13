import { useEffect, useState } from "react";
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
import Manifesto from "./components/sections/Manifesto";
import ClosingSection from "./components/sections/ClosingSection";
import SpotlightCanvas from "./components/spotlight/SpotlightCanvas";

function App() {
  const shouldReduceMotion = useReducedMotion();
  const [theme, setTheme] = useState(() => {
    if (document.documentElement.dataset.theme === "dark") return "dark";

    try {
      return localStorage.getItem("luma-field-theme") === "dark" ? "dark" : "light";
    } catch {
      return "light";
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#11130f" : "#e9e7e0");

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
    <div className="site-shell">
      <Header theme={theme} onThemeToggle={handleThemeToggle} />
      <main>
        <Hero />
        <Philosophy />
        <ImageBanner />
        <VisualGallery />
        <EditorialStories />
        <LandscapeFeature />
        <Manifesto />
        <ClosingSection />
      </main>
      <Footer />
      <SpotlightCanvas theme={theme} />
      <div className="pointer-hint" aria-hidden="true">
        <span className="pointer-hint-dot" />
        MOVE TO REVEAL
      </div>
    </div>
  );

  if (shouldReduceMotion) return page;

  return (
    <ReactLenis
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
