import { photos } from "../../data/gallery";
import Photo from "../ui/Photo";
import Reveal from "../ui/Reveal";

function ClosingSection() {
  return (
    <section className="closing-section">
      <div className="closing-image-wrap">
        <Photo image={photos.gallery} className="closing-image" />
        <div className="closing-image-shade" />
        <div className="closing-image-label">
          <span>06 / 08</span>
          <span>THE OPEN ARCHIVE</span>
        </div>
      </div>
      <Reveal className="closing-copy">
        <p className="eyebrow">
          <span className="eyebrow-line" />
          THERE IS ALWAYS MORE
        </p>
        <h2>
          More to
          <br />
          <em>discover.</em>
        </h2>
        <p>
          Take a moment. Follow the details. Let the ordinary become
          something worth remembering.
        </p>
        <a className="button button--dark" href="#top">
          Return to the beginning
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
            <path d="M5 15 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </Reveal>
    </section>
  );
}

export default ClosingSection;
