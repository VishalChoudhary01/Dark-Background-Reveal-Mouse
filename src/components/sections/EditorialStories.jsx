import { photos } from "../../data/gallery";
import Photo from "../ui/Photo";
import Reveal from "../ui/Reveal";

const stories = [
  {
    id: "03",
    kicker: "ARCHITECTURE / STILLNESS",
    title: "Architecture of silence.",
    copy: "The most memorable spaces do not always ask for attention. They let proportion, material, and a passing line of sunlight do the talking.",
    image: photos.blinds,
    alt: "Linear morning light and shadows across a modern interior",
    imageSide: "left",
    note: "A STUDY OF LINES",
  },
  {
    id: "04",
    kicker: "OBJECTS / MATERIAL",
    title: "The beauty of the in-between.",
    copy: "A surface can hold a thousand small histories. Texture, weight, and the quiet relationship between objects turn a simple composition into something worth staying with.",
    image: photos.stone,
    alt: "Natural stone and sculptural forms arranged in a quiet still life",
    imageSide: "right",
    note: "A STUDY OF FORM",
  },
];

function EditorialStories() {
  return (
    <section className="stories-section section-pad" id="stories">
      <div className="section-heading">
        <p className="eyebrow"><span className="eyebrow-line" />TWO WAYS OF SEEING</p>
        <span className="section-index">03 / 08</span>
      </div>

      <div className="story-stack">
        {stories.map((story, index) => (
          <article
            className={"story-row story-row--" + story.imageSide}
            key={story.id}
          >
            <Reveal className="story-image-wrap" delay={index * 0.04}>
              <Photo image={story.image} className="story-image" />
              <span className="story-image-note">{story.note}</span>
            </Reveal>
            <Reveal className="story-copy" delay={0.12 + index * 0.05}>
              <span className="overline">{story.id} / {story.kicker}</span>
              <h2>{story.title}</h2>
              <p>{story.copy}</p>
              <span className="story-rule" />
              <span className="story-index">FIELD NOTE {story.id}</span>
            </Reveal>
          </article>
        ))}
      </div>
    </section>
  );
}

export default EditorialStories;
