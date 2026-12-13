import { photos } from "../../data/gallery";
import Photo from "../ui/Photo";
import Reveal from "../ui/Reveal";

function Philosophy() {
  return (
    <section className="philosophy-section section-pad" id="principle">
      <div className="section-heading">
        <p className="eyebrow"><span className="eyebrow-line" />THE PHILOSOPHY</p>
        <span className="section-index">01 / 08</span>
      </div>

      <div className="philosophy-grid">
        <Reveal className="philosophy-image-wrap">
          <Photo image={photos.courtyard} className="philosophy-image" />
          <div className="image-index">FIG. 01 — A STUDY IN STILLNESS</div>
        </Reveal>

        <div className="philosophy-copy">
          <Reveal>
            <span className="overline">THE ART OF NOTICING</span>
            <h2>
              Every space
              <br />
              has a story.
              <br />
              Every shadow
              <br />
              has a <em>direction.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="lead-copy">
              Attention is a kind of light. It gives shape to the things we
              choose to notice, and lets everything else fall gently away.
            </p>
            <p className="body-copy">
              Luma Field is a collection of visual moments: architecture that
              feels like sculpture, landscapes that invite stillness, and
              small details that become extraordinary when we pause long
              enough to see them.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="principle-list">
              <span><b>01</b> LIGHT / The way a place reveals itself</span>
              <span><b>02</b> FORM / The shape of what remains</span>
              <span><b>03</b> PERSPECTIVE / A reason to look again</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default Philosophy;
