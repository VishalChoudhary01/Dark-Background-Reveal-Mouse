import { motion } from "motion/react";

function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === "dark";

  return (
    <motion.button
      type="button"
      className="theme-toggle"
      onClick={onToggle}
      whileTap={{ scale: 0.9 }}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      <motion.svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        fill="none"
        animate={{ rotate: isDark ? 0 : -18 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        {isDark ? (
          <>
            <circle cx="12" cy="12" r="3.7" stroke="currentColor" strokeWidth="1.45" />
            <path d="M12 2.5v2M12 19.5v2M21.5 12h-2M4.5 12h-2m16.2-6.7-1.4 1.4M6.7 17.3l-1.4 1.4m12 0-1.4-1.4M6.7 6.7 5.3 5.3" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
          </>
        ) : (
          <path
            d="M19.1 14.2A7.9 7.9 0 0 1 9.8 4.9a8.2 8.2 0 1 0 9.3 9.3Z"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </motion.svg>
      <span className="sr-only">{isDark ? "Light mode" : "Dark mode"}</span>
    </motion.button>
  );
}

function Header({ theme, onThemeToggle }) {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Luma Field home">
        <span className="brand-mark" aria-hidden="true">
          <span>L</span>
        </span>
        <span className="brand-lockup">
          <span className="brand-name">LUMA FIELD</span>
          <span className="brand-descriptor">AN OPEN VISUAL JOURNAL</span>
        </span>
      </a>

      <nav className="desktop-nav" aria-label="Main navigation">
        <a href="#principle"><span>01</span> Perspective</a>
        <a href="#gallery"><span>02</span> Gallery</a>
        <a href="#stories"><span>03</span> Stories</a>
      </nav>

      <div className="header-actions">
        <span className="header-edition">VOL. 01 <i /> 2026</span>
        <span className="header-divider" aria-hidden="true" />
        <ThemeToggle theme={theme} onToggle={onThemeToggle} />
      </div>
    </header>
  );
}

export default Header;
