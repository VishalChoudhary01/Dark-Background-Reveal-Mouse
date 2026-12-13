import { motion } from "motion/react";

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
        <a href="#principle">Perspective</a>
        <a href="#gallery">Gallery</a>
        <a href="#stories">Stories</a>
      </nav>

      <div className="header-actions">
        <ThemeToggle theme={theme} onToggle={onThemeToggle} />
        <a className="header-note" href="#gallery">
          <span className="status-dot" />
          VISUAL JOURNAL 001
        </a>
      </div>
    </header>
  );
}

export default Header;
