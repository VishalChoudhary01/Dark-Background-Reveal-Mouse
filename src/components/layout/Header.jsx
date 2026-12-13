import { motion } from "motion/react";

function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === "dark";

  return (
    <motion.button
      type="button"
      className="grid size-10 shrink-0 place-items-center rounded-full bg-transparent p-0 text-ink transition-colors duration-[220ms] hover:bg-[color-mix(in_srgb,var(--accent)_10%,transparent)] hover:text-accent focus-visible:outline focus-visible:outline-1 focus-visible:outline-accent focus-visible:outline-offset-[3px] max-[559px]:size-[38px]"
      onClick={onToggle}
      whileTap={{ scale: 0.9 }}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      <motion.svg
        className="block size-[19px]"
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
    <header className="relative z-[60] grid min-h-[70px] grid-cols-[minmax(0,1fr)_auto] items-center gap-[18px] border-b border-line bg-paper px-5 transition-[background-color,border-color] duration-300 mobile:min-h-[76px] mobile:px-[5vw] tablet:min-h-[86px] tablet:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] tablet:gap-[clamp(22px,4vw,64px)] tablet:px-[clamp(24px,5.6vw,88px)]">
      <a className="inline-flex w-fit items-center gap-3" href="#top" aria-label="Luma Field home">
        <span className="relative grid size-[31px] shrink-0 place-items-center rounded-full border border-accent font-display text-[16px] font-semibold text-accent after:absolute after:inset-1 after:rounded-full after:border after:border-line after:content-[''] tablet:size-[34px]">
          L
        </span>
        <span className="grid gap-1">
          <span className="font-display text-[10px] font-extrabold leading-none tracking-[0.17em] text-ink tablet:text-[11px]">
            LUMA FIELD
          </span>
          <span className="font-mono text-[6px] leading-none tracking-[0.1em] text-ink-muted tablet:text-[7px]">
            AN OPEN VISUAL JOURNAL
          </span>
        </span>
      </a>

      <nav className="hidden items-center justify-center gap-[clamp(23px,3.2vw,48px)] tablet:flex" aria-label="Main navigation">
        <a
          className="group relative inline-flex items-center gap-2 py-2.5 font-mono text-[9px] tracking-[0.035em] text-ink-soft transition-colors duration-200 hover:text-ink after:absolute after:bottom-0.5 after:left-0 after:right-0 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-[260ms] after:ease-[cubic-bezier(0.22,1,0.36,1)] after:content-[''] hover:after:scale-x-100"
          href="#principle"
        >
          <span className="text-[7px] text-accent opacity-80">01</span> Perspective
        </a>
        <a
          className="group relative inline-flex items-center gap-2 py-2.5 font-mono text-[9px] tracking-[0.035em] text-ink-soft transition-colors duration-200 hover:text-ink after:absolute after:bottom-0.5 after:left-0 after:right-0 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-[260ms] after:ease-[cubic-bezier(0.22,1,0.36,1)] after:content-[''] hover:after:scale-x-100"
          href="#gallery"
        >
          <span className="text-[7px] text-accent opacity-80">02</span> Gallery
        </a>
        <a
          className="group relative inline-flex items-center gap-2 py-2.5 font-mono text-[9px] tracking-[0.035em] text-ink-soft transition-colors duration-200 hover:text-ink after:absolute after:bottom-0.5 after:left-0 after:right-0 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-[260ms] after:ease-[cubic-bezier(0.22,1,0.36,1)] after:content-[''] hover:after:scale-x-100"
          href="#stories"
        >
          <span className="text-[7px] text-accent opacity-80">03</span> Stories
        </a>
      </nav>

      <div className="col-start-2 row-start-1 flex items-center justify-end gap-[17px] tablet:col-auto tablet:row-auto">
        <span className="hidden whitespace-nowrap font-mono text-[8px] tracking-[0.1em] text-ink-muted tablet:inline">
          VOL. 01 <i className="mb-0.5 mx-1.5 inline-block size-[3px] rounded-full bg-accent" /> 2026
        </span>
        <span className="hidden h-[22px] w-px bg-line tablet:inline-block" aria-hidden="true" />
        <ThemeToggle theme={theme} onToggle={onThemeToggle} />
      </div>
    </header>
  );
}

export default Header;
