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
    <section className="bg-paper-deep px-[22px] py-[76px] transition-colors duration-[360ms] mobile:px-[clamp(24px,9.2vw,148px)] mobile:py-[clamp(82px,9vw,142px)]" id="stories">
      <div className="flex items-center justify-between border-b border-line pb-[18px]">
        <p className="flex items-center gap-3 font-mono text-[9px] leading-[1.55] tracking-[0.13em] text-ink-muted">
          <span className="inline-block h-px w-[25px] bg-current" />
          TWO WAYS OF SEEING
        </p>
        <span className="font-mono text-[8px] tracking-[0.1em] text-ink-muted">03 / 08</span>
      </div>

      <div className="grid gap-[68px] pt-12 mobile:gap-[clamp(84px,12vw,170px)] mobile:pt-[clamp(62px,8vw,110px)]">
        {stories.map((story, index) => {
          const isRight = story.imageSide === "right";

          return (
            <article
              className={"grid grid-cols-1 items-center gap-[25px] mobile:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] mobile:gap-7 tablet:gap-[clamp(50px,10vw,150px)] " + (isRight ? "tablet:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]" : "tablet:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]")}
              key={story.id}
            >
              <Reveal
                className={"relative min-w-0 " + (isRight ? "mobile:col-start-2 mobile:row-start-1" : "mobile:col-start-1 mobile:row-start-1")}
                delay={index * 0.04}
              >
                <Photo
                  image={story.image}
                  className="block h-[390px] w-full object-cover mobile:h-[440px] tablet:h-[clamp(390px,48vw,620px)]"
                />
                <span className="mt-[13px] block font-mono text-[8px] tracking-[0.11em] text-ink-muted">
                  {story.note}
                </span>
              </Reveal>
              <Reveal
                className={"max-w-[470px] py-[22px] max-[559px]:py-0 " + (isRight ? "mobile:col-start-1 mobile:row-start-1" : "mobile:col-start-2 mobile:row-start-1")}
                delay={0.12 + index * 0.05}
              >
                <span className="font-mono text-[9px] leading-[1.55] tracking-[0.13em] text-ink-muted">
                  {story.id} / {story.kicker}
                </span>
                <h2 className="mt-[25px] font-display text-[48px] font-medium leading-none tracking-[-0.085em] text-ink mobile:text-[clamp(36px,5vw,52px)] tablet:text-[clamp(42px,5vw,72px)]">
                  {story.title}
                </h2>
                <p className="mt-6 max-w-[405px] text-[13px] leading-[1.95] text-ink-soft">
                  {story.copy}
                </p>
                <span className="mt-[34px] block h-px w-11 bg-accent" />
                <span className="mt-[15px] block font-mono text-[8px] tracking-[0.1em] text-ink-muted">
                  FIELD NOTE {story.id}
                </span>
              </Reveal>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default EditorialStories;
