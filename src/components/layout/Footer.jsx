function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <a className="brand brand--footer" href="#top">
          <span className="brand-mark">L</span>
          <span className="brand-name">LUMA FIELD</span>
        </a>
        <a className="back-top" href="#top">
          BACK TO THE BEGINNING
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
            <path d="M5 15 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
      <div className="footer-bottom">
        <span>AN EDITORIAL STUDY IN LIGHT, FORM & PERSPECTIVE</span>
        <span>© 2026 LUMA FIELD</span>
        <a href="https://unsplash.com/license" target="_blank" rel="noreferrer">
          PHOTOGRAPHY VIA UNSPLASH
        </a>
      </div>
    </footer>
  );
}

export default Footer;
