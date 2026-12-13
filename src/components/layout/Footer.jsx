function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-paper px-[22px] pb-7 pt-12 transition-colors duration-300 mobile:px-[clamp(24px,9.2vw,148px)] mobile:pt-[66px]">
      <div className="grid gap-12 border-b border-line pb-12 tablet:grid-cols-[1.2fr_0.8fr_0.7fr] tablet:gap-10 tablet:pb-[62px]">
        <div className="max-w-[440px]">
          <a className="inline-flex w-fit items-center gap-3" href="#top" aria-label="Luma Field home">
            <span className="relative grid size-[34px] place-items-center rounded-full border border-accent font-display text-[16px] font-semibold text-accent after:absolute after:inset-1 after:rounded-full after:border after:border-line after:content-['']">
              L
            </span>
            <span className="grid gap-1">
              <span className="font-display text-[11px] font-extrabold tracking-[0.17em] text-ink">LUMA FIELD</span>
              <span className="font-mono text-[7px] tracking-[0.1em] text-ink-muted">AN OPEN VISUAL JOURNAL</span>
            </span>
          </a>
          <p className="mt-7 max-w-[360px] font-display text-[clamp(22px,2.4vw,32px)] font-medium leading-[1.3] tracking-[-0.055em] text-ink">
            Look a little closer.
            <br />
            <em className="font-serif font-normal text-accent">Find something more.</em>
          </p>
        </div>

        <div className="grid content-start gap-4">
          <span className="font-mono text-[8px] tracking-[0.14em] text-ink-muted">EXPLORE THE JOURNAL</span>
          <nav className="grid justify-items-start gap-3" aria-label="Footer navigation">
            <a className="font-display text-[13px] text-ink-soft transition-colors duration-200 hover:text-accent" href="#principle">Perspective <span className="ml-2 font-mono text-[8px] text-ink-muted">01</span></a>
            <a className="font-display text-[13px] text-ink-soft transition-colors duration-200 hover:text-accent" href="#gallery">Gallery <span className="ml-2 font-mono text-[8px] text-ink-muted">02</span></a>
            <a className="font-display text-[13px] text-ink-soft transition-colors duration-200 hover:text-accent" href="#stories">Stories <span className="ml-2 font-mono text-[8px] text-ink-muted">03</span></a>
          </nav>
        </div>

        <div className="grid content-start gap-4">
          <span className="font-mono text-[8px] tracking-[0.14em] text-ink-muted">A NOTE ON THE WORK</span>
          <p className="max-w-[260px] text-[11px] leading-[1.9] text-ink-soft">
            An independent visual study of light, space, and the small details that make a moment stay with us.
          </p>
          <a
            className="mt-1 inline-flex w-fit items-center gap-3 border-b border-accent/60 pb-2 font-mono text-[8px] tracking-[0.1em] text-ink transition-colors duration-200 hover:text-accent"
            href="#top"
          >
            BACK TO THE BEGINNING
            <svg className="size-3.5" aria-hidden="true" viewBox="0 0 20 20" fill="none">
              <path d="M5 15 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>

      <div className="flex flex-col gap-3 pt-5 font-mono text-[7px] tracking-[0.09em] text-ink-muted mobile:flex-row mobile:items-center mobile:justify-between">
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
