import { photos } from "../../data/gallery";
import Photo from "../ui/Photo";
import Reveal from "../ui/Reveal";

function Manifesto() {
  return (
    <section className="manifesto-section" id="approach">
      <div className="manifesto-topline">
        <span>05 / 08 — THE APPROACH</span>
        <span>LESS NOISE. MORE NOTICE.</span>
      </div>
      <div className="manifesto-grid">
        <div className="manifesto-content">
          <Reveal>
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
            <p className="manifesto-description">
              Designed to invite exploration, not demand attention. The
              motion is soft, the edges are generous, and the content is
              always there.
            </p>
          </Reveal>
        </div>
        <Reveal className="manifesto-image-wrap" delay={0.12}>
          <Photo image={photos.mist} className="manifesto-image" />
          <span className="manifesto-image-caption">A MOMENT BETWEEN LIGHT AND LAND</span>
        </Reveal>
      </div>
      <div className="manifesto-bottomline">
        <span>BUILT FOR THE CURIOUS</span>
        <span>LOOK AGAIN / LOOK CLOSER</span>
      </div>
    </section>
  );
}

export default Manifesto;
