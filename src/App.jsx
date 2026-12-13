import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ReactLenis } from "lenis/react";
import SpotlightCanvas from "./components/spotlight/SpotlightCanvas";

const studies = [
  {
    number: "01",
    category: "LIGHT / FORM",
    title: "The quiet geometry",
    description:
      "A study in contrast, negative space, and the details that only appear when you slow down.",
    visual: "study-visual--orbit",
    tag: "FORM STUDY",
  },
  {
    number: "02",
    category: "DEPTH / SURFACE",
    title: "Made of atmosphere",
    description:
      "Layers, translucent surfaces, and a little tension between what is seen and what is hidden.",
    visual: "study-visual--surface",
    tag: "MATERIAL STUDY",
  },
  {
    number: "03",
    category: "MOTION / TIME",
    title: "A softer kind of motion",
    description:
      "Movement with intention. A response that feels considered instead of calling for attention.",
    visual: "study-visual--motion",
    tag: "MOTION STUDY",
  },
];

function ArrowIcon({ diagonal = false }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="arrow-icon" fill="none">
      {diagonal ? (
        <path
          d="M5 15 15 5M6 5h9v9"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M3.5 10h12m-5-5 5 5-5 5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === "dark";

  return (
    <motion.button
      type="button"
      className="theme-toggle"
      onClick={onToggle}
      whileTap={{ scale: 0.94 }}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDark ? (
        <svg viewBox="0 0 20 20" aria-hidden="true" fill="none">
          <circle cx="10" cy="10" r="3.3" stroke="currentColor" strokeWidth="1.35" />
          <path d="M10 1.8v2M10 16.2v2M18.2 10h-2M3.8 10h-2m14-5.8-1.4 1.4M5.6 14.4l-1.4 1.4m11.6 0-1.4-1.4M5.6 5.6 4.2 4.2" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
        </svg>
      ) : (
        <svg viewBox="0 0 20 20" aria-hidden="true" fill="none">
          <path d="M15.9 12.2A6.7 6.7 0 0 1 7.8 4.1a6.8 6.8 0 1 0 8.1 8.1Z" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
      <span>{isDark ? "DARK" : "LIGHT"}</span>
    </motion.button>
  );
}

function Header({ theme, onThemeToggle }) {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Luma Field home">
        <span className="brand-mark">L</span>
        <span className="brand-name">LUMA FIELD</span>
      </a>
      <nav className="desktop-nav" aria-label="Main navigation">
        <a href="#principle">Principle</a>
        <a href="#studies">Studies</a>
        <a href="#approach">Approach</a>
      </nav>
      <ThemeToggle theme={theme} onToggle={onThemeToggle} />
      <a className="header-note" href="#studies">
        <span className="status-dot" />
        INTERACTIVE STUDY 001
      </a>
    </header>
  );
}

function Hero({ shouldReduceMotion }) {
  const rotation = shouldReduceMotion
    ? undefined
    : { duration: 42, repeat: Infinity, ease: "linear" };

  return (
    <section className="hero-section" id="top">
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="eyebrow-line" />
          AN EXPERIMENT IN PERCEPTION
        </p>
        <h1>
          See what
          <br />
          waits in the <em>light.</em>
        </h1>
        <p className="hero-description">
          A small shift in perspective can change the whole picture. Move
          through the page and let the details find you.
        </p>
        <div className="hero-actions">
          <a className="button button--dark" href="#principle">
            Explore the idea <ArrowIcon />
          </a>
          <span className="micro-note">BEST EXPERIENCED WITH A POINTER</span>
        </div>
      </div>

      <div className="hero-art" aria-label="Abstract light and shadow artwork">
        <div className="art-caption art-caption--top">
          <span>FIELD NOTE</span>
          <span>NO. 001 — 2026</span>
        </div>
        <motion.div
          className="art-orbit art-orbit--outer"
          animate={shouldReduceMotion ? undefined : { rotate: 360 }}
          transition={rotation}
        />
        <motion.div
          className="art-orbit art-orbit--inner"
          animate={shouldReduceMotion ? undefined : { rotate: -360 }}
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 34, repeat: Infinity, ease: "linear" }
          }
        />
        <motion.div
          className="art-core"
          animate={
            shouldReduceMotion
              ? undefined
              : { y: [0, -9, 0], scale: [1, 1.025, 1] }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 7, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <span className="art-core-label">A STUDY OF</span>
          <span className="art-core-word">
            VISIBLE
            <br />
            THINGS
          </span>
          <span className="art-core-foot">MOVE TO REVEAL</span>
        </motion.div>
        <div className="art-crosshair art-crosshair--one" />
        <div className="art-crosshair art-crosshair--two" />
        <div className="art-caption art-caption--bottom">
          <span>LIGHT IS A MATERIAL</span>
          <span>SCROLL TO DISCOVER ↓</span>
        </div>
      </div>

      <div className="hero-index" aria-hidden="true">
        <span>01</span>
        <span className="hero-index-rule" />
        <span>03</span>
      </div>
    </section>
  );
}

function Principle() {
  return (
    <section className="principle-section section-pad" id="principle">
      <div className="section-heading">
        <p className="eyebrow">
          <span className="eyebrow-line" />
          THE PRINCIPLE
        </p>
        <span className="section-index">01 / 03</span>
      </div>

      <div className="principle-grid">
        <h2>
          Not everything
          <br />
          needs to be
          <br />
          <em>seen at once.</em>
        </h2>
        <div className="principle-aside">
          <p className="lead-copy">
            Attention is a kind of light. It gives shape to the things we
            choose to notice, and lets everything else fall gently away.
          </p>
          <p className="body-copy">
            This page is built around one simple interaction: a soft field
            follows your pointer, bringing the original colour and detail
            back into view. No duplicated content. No cut-out window. Just
            the page, and a little more focus.
          </p>
          <a className="text-link" href="#studies">
            See the studies <ArrowIcon diagonal />
          </a>
        </div>
      </div>

      <div className="principle-rule">
        <span>01 — PRESENCE</span>
        <span>02 — CONTRAST</span>
        <span>03 — DISCOVERY</span>
      </div>
    </section>
  );
}

function Studies() {
  return (
    <section className="studies-section section-pad" id="studies">
      <div className="section-heading">
        <p className="eyebrow">
          <span className="eyebrow-line" />
          THREE SMALL STUDIES
        </p>
        <span className="section-index">02 / 03</span>
      </div>

      <div className="studies-intro">
        <h2>
          Different surfaces.
          <br />
          <em>One point of view.</em>
        </h2>
        <p className="body-copy">
          The reveal travels with you. Try it over the artwork, the type,
          and the quiet spaces in between.
        </p>
      </div>

      <div className="study-grid">
        {studies.map((study) => (
          <article className="study-card" key={study.number}>
            <div className={"study-visual " + study.visual}>
              <span className="study-tag">{study.tag}</span>
              <span className="study-number">{study.number}</span>
              <div className="study-artwork" aria-hidden="true">
                {study.number === "01" && (
                  <>
                    <span className="orbit-shape orbit-shape--a" />
                    <span className="orbit-shape orbit-shape--b" />
                    <span className="orbit-center" />
                  </>
                )}
                {study.number === "02" && (
                  <>
                    <span className="surface-shape surface-shape--a" />
                    <span className="surface-shape surface-shape--b" />
                    <span className="surface-shape surface-shape--c" />
                  </>
                )}
                {study.number === "03" && (
                  <>
                    <span className="motion-shape motion-shape--a" />
                    <span className="motion-shape motion-shape--b" />
                    <span className="motion-shape motion-shape--c" />
                  </>
                )}
              </div>
              <span className="visual-coordinate">LF / {study.number}</span>
            </div>

            <div className="study-meta">
              <span>{study.category}</span>
              <span>2026</span>
            </div>
            <div className="study-card-bottom">
              <div>
                <h3>{study.title}</h3>
                <p>{study.description}</p>
              </div>
              <span className="card-arrow">
                <ArrowIcon diagonal />
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Manifesto() {
  return (
    <section className="manifesto-section" id="approach">
      <div className="manifesto-topline">
        <span>THE APPROACH</span>
        <span>03 / 03</span>
      </div>
      <div className="manifesto-content">
        <p className="eyebrow eyebrow--light">
          <span className="eyebrow-line" />
          A QUIETER INTERACTION
        </p>
        <h2>
          Focus is not
          <br />
          a filter. It is a
          <br />
          <em>feeling.</em>
        </h2>
        <p>
          Designed to invite exploration, not demand attention. The motion
          is soft, the edges are generous, and the content is always there.
        </p>
      </div>
      <div className="manifesto-mark" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="manifesto-bottomline">
        <span>BUILT FOR THE CURIOUS</span>
        <span>LESS NOISE. MORE NOTICE.</span>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <a className="brand brand--footer" href="#top">
          <span className="brand-mark">L</span>
          <span className="brand-name">LUMA FIELD</span>
        </a>
        <a className="back-top" href="#top">
          BACK TO THE TOP <ArrowIcon diagonal />
        </a>
      </div>
      <div className="footer-bottom">
        <span>AN INTERACTIVE STUDY IN LIGHT & ATTENTION</span>
        <span>© 2026 LUMA FIELD</span>
      </div>
    </footer>
  );
}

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
        <Hero shouldReduceMotion={shouldReduceMotion} />
        <Principle />
        <Studies />
        <Manifesto />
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
