import { photos } from "../../data/gallery";
import Photo from "../ui/Photo";
import Reveal from "../ui/Reveal";

function LandscapeFeature() {
  return (
    <section className="landscape-feature">
      <Photo image={photos.mountain} className="landscape-image" />
      <div className="landscape-overlay" />
      <div className="landscape-topline">
        <span>04 / 08 — BEYOND THE BUILT</span>
        <span>LANDSCAPE STUDY</span>
      </div>
      <Reveal className="landscape-copy">
        <p className="eyebrow eyebrow--light">
          <span className="eyebrow-line" />
          FIND ANOTHER PERSPECTIVE
        </p>
        <h2>
          The world is
          <br />
          wider than
          <br />
          <em>the frame.</em>
        </h2>
        <p>
          Step back. Look out. Let the horizon remind you that there is
          always another way to see.
        </p>
      </Reveal>
      <div className="landscape-bottomline">
        <span>THE SPACE BETWEEN HERE AND THERE</span>
        <span>SCROLL / 05</span>
      </div>
    </section>
  );
}

export default LandscapeFeature;
