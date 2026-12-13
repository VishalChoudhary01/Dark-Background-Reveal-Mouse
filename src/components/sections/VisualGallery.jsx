import { motion, useReducedMotion } from "motion/react";
import { galleryItems } from "../../data/gallery";
import Photo from "../ui/Photo";
import Reveal from "../ui/Reveal";

function VisualGallery() {
  const shouldReduceMotion = useReducedMotion();
  const total = String(galleryItems.length).padStart(2, "0");

  return (
    <section className="gallery-section section-pad" id="gallery">
      <div className="section-heading">
        <p className="eyebrow"><span className="eyebrow-line" />A CURATED COLLECTION</p>
        <span className="section-index">02 / 08</span>
      </div>

      <div className="gallery-intro">
        <Reveal>
          <h2>
            Different surfaces.
            <br />
            <em>One point of view.</em>
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="gallery-intro-aside">
          <p className="body-copy">
            A collection of moments, materials and places. Each image is an
            invitation to look a little closer.
          </p>
          <span className="gallery-count">{total} IMAGES / SELECTED JOURNAL</span>
        </Reveal>
      </div>

      <div className="gallery-grid">
        {galleryItems.map((item, index) => (
          <motion.article
            className={"gallery-card " + item.layout}
            key={item.id}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.72,
              delay: shouldReduceMotion ? 0 : (index % 4) * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="gallery-image-wrap">
              <Photo image={item.image} className="gallery-image" />
              <div className="gallery-image-shade" />
              <span className="gallery-number">{item.id} / {total}</span>
              <span className="gallery-open" aria-hidden="true">↗</span>
              <div className="gallery-caption">
                <span>{item.category}</span>
                <h3>{item.title}</h3>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
      <div className="gallery-foot">
        <span>AN OPEN ARCHIVE OF VISUAL CURIOSITIES</span>
        <span>10 FRAMES / LOOK CLOSER ↓</span>
      </div>
    </section>
  );
}

export default VisualGallery;
