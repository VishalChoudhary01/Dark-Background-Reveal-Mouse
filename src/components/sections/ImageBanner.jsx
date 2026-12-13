import { motion, useReducedMotion } from "motion/react";
import { photos } from "../../data/gallery";
import Photo from "../ui/Photo";
import Reveal from "../ui/Reveal";

function ImageBanner() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="image-banner-section" aria-label="Light changes everything">
      <Photo image={photos.corridor} className="banner-image" />
      <div className="banner-overlay" />
      <div className="banner-grain" />
      <div className="banner-content">
        <Reveal>
          <p className="eyebrow eyebrow--light">
            <span className="eyebrow-line" />
            LIGHT / SPACE / TIME
          </p>
          <h2>
            Light changes
            <br />
            <em>everything.</em>
          </h2>
          <p>
            It shifts the weight of a room, redraws its edges, and makes
            familiar spaces feel entirely new.
          </p>
        </Reveal>
        <motion.span
          className="banner-coordinate"
          animate={shouldReduceMotion ? undefined : { y: [0, -7, 0] }}
          transition={shouldReduceMotion ? undefined : { duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          02° / THE QUALITY OF LIGHT
        </motion.span>
      </div>
      <div className="banner-bottomline">
        <span>OBSERVE THE ORDINARY</span>
        <span>01 — 08</span>
      </div>
    </section>
  );
}

export default ImageBanner;
