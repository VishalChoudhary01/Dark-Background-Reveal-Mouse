function Footer() {
  return (
    <footer className="border-t border-line bg-paper px-5 pb-[23px] pt-8 transition-[background-color,border-color] duration-300 tablet:px-[clamp(24px,5.6vw,88px)]">
      <div className="flex items-center justify-between gap-[18px] max-[559px]:items-start">
        <a className="inline-flex w-fit items-center gap-3" href="#top" aria-label="Luma Field home">
          <span className="relative grid size-[31px] place-items-center rounded-full border border-accent font-display text-[16px] font-semibold text-accent after:absolute after:inset-1 after:rounded-full after:border after:border-line after:content-['']">
            L
          </span>
          <span className="font-display text-[11px] font-extrabold tracking-[0.17em] text-ink">
            LUMA FIELD
          </span>
        </a>
        <a
          className="inline-flex items-center gap-[11px] font-mono text-[8px] tracking-[0.1em] text-ink-soft transition-colors duration-200 hover:text-accent"
          href="#top"
        >
          BACK TO THE BEGINNING
          <svg className="size-[15px]" aria-hidden="true" viewBox="0 0 20 20" fill="none">
            <path d="M5 15 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
      <div className="mt-[31px] flex items-center justify-between gap-[18px] border-t border-line pt-4 font-mono text-[7px] tracking-[0.09em] text-ink-muted max-[559px]:items-start max-[559px]:flex-col max-[559px]:gap-2.5">
        <span>AN EDITORIAL STUDY IN LIGHT, FORM &amp; PERSPECTIVE</span>
        <span>© 2026 LUMA FIELD</span>
        <a className="transition-colors duration-200 hover:text-accent" href="https://unsplash.com/license" target="_blank" rel="noreferrer">
          PHOTOGRAPHY VIA UNSPLASH
        </a>
      </div>
    </footer>
  );
}

export default Footer;
