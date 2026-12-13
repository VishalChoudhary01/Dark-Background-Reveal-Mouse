import { motion, useReducedMotion } from "motion/react";
import { photos } from "../../data/gallery";
import Photo from "../ui/Photo";
import Reveal from "../ui/Reveal";

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M3.5 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="hero-section editorial-hero" id="top">
      <div className="hero-copy">
        <Reveal>
          <p className="eyebrow">
            <span className="eyebrow-line" />
            AN EDITORIAL WORLD OF LIGHT
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h1>
            See beyond
            <br />
            what meets
            <br />
            the <em>eye.</em>
          </h1>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="hero-description">
            A visual exploration of light, form, texture, and the beauty
            hidden in ordinary moments.
          </p>
          <div className="hero-actions">
            <a className="button button--dark" href="#gallery">
              Explore the journal <ArrowIcon />
            </a>
            <span className="micro-note">SCROLL SLOWLY. NOTICE MORE.</span>
          </div>
        </Reveal>
        <div className="hero-footnote">
          <span>FIELD NOTES / 001</span>
          <span>26° / 48° — AN OPEN PERSPECTIVE</span>
        </div>
      </div>

      <Reveal className="hero-visual" delay={0.12} y={34}>
        <div className="hero-photo-frame">
          <Photo
            image={photos.hero}
            className="hero-photo"
            loading="eager"
            fetchPriority="high"
            sizes="(max-width: 720px) 100vw, 48vw"
          />
          <div className="hero-photo-vignette" />
          <div className="hero-photo-topline">
            <span>01 / ARCHITECTURE</span>
            <span>LIGHT STUDY</span>
          </div>
          <div className="hero-photo-caption">
            <span>THE QUIET PASSAGE</span>
            <span>JAPAN — 2026</span>
          </div>
        </div>
        <motion.div
          className="hero-orbit-label"
          animate={shouldReduceMotion ? undefined : { rotate: 360 }}
          transition={shouldReduceMotion ? undefined : { duration: 52, repeat: Infinity, ease: "linear" }}
        >
          <span>FORM FOLLOWS FEELING · FORM FOLLOWS FEELING ·</span>
        </motion.div>
        <span className="hero-vertical-note">AN EXERCISE IN SEEING</span>
      </Reveal>
      <div className="hero-index" aria-hidden="true">
        <span>01</span>
        <span className="hero-index-rule" />
        <span>08</span>
      </div>
    </section>
  );
}

export default Hero;
