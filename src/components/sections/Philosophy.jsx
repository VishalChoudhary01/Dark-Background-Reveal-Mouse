import { photos } from "../../data/gallery";
import Photo from "../ui/Photo";
import Reveal from "../ui/Reveal";

function Philosophy() {
  return (
    <section className="bg-paper-deep px-[22px] py-[76px] transition-colors duration-[360ms] mobile:px-[clamp(24px,9.2vw,148px)] mobile:py-[clamp(82px,9vw,142px)]" id="principle">
      <div className="flex items-center justify-between border-b border-line pb-[18px]">
        <p className="flex items-center gap-3 font-mono text-[9px] leading-[1.55] tracking-[0.13em] text-ink-muted">
          <span className="inline-block h-px w-[25px] bg-current" />
          THE PHILOSOPHY
        </p>
        <span className="font-mono text-[8px] tracking-[0.1em] text-ink-muted">01 / 08</span>
      </div>

      <div className="grid grid-cols-1 items-center gap-9 pt-[42px] mobile:gap-11 mobile:pt-12 tablet:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] tablet:gap-[clamp(50px,9vw,142px)] tablet:pt-[clamp(54px,7vw,100px)]">
        <Reveal className="relative min-w-0">
          <Photo
            image={photos.courtyard}
            className="block h-[410px] w-full object-cover object-[54%_center] mobile:h-[clamp(360px,78vw,620px)] tablet:h-[clamp(420px,52vw,650px)]"
          />
          <div className="mt-[13px] flex justify-between font-mono text-[8px] tracking-[0.1em] text-ink-muted">
            <span>FIG. 01 — A STUDY IN STILLNESS</span>
          </div>
        </Reveal>

        <div className="max-w-[660px] py-5">
          <Reveal>
            <span className="font-mono text-[9px] leading-[1.55] tracking-[0.13em] text-ink-muted">
              THE ART OF NOTICING
            </span>
            <h2 className="mt-[27px] font-display text-[clamp(43px,11vw,58px)] font-medium leading-[1.01] tracking-[-0.085em] text-ink mobile:text-[clamp(44px,5.3vw,76px)]">
              Every space
              <br />
              has a story.
              <br />
              Every shadow
              <br />
              has a <em className="font-serif font-normal text-accent">direction.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-8 max-w-[480px] font-display text-[19px] font-medium leading-[1.5] tracking-[-0.035em] text-ink mobile:text-[clamp(18px,1.8vw,25px)]">
              Attention is a kind of light. It gives shape to the things we
              choose to notice, and lets everything else fall gently away.
            </p>
            <p className="mt-[17px] max-w-[470px] text-[12px] leading-[1.95] text-ink-soft">
              Luma Field is a collection of visual moments: architecture that
              feels like sculpture, landscapes that invite stillness, and
              small details that become extraordinary when we pause long
              enough to see them.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-[35px] grid max-w-[470px] border-t border-line">
              <span className="flex gap-[15px] border-b border-line py-[13px] font-mono text-[8px] tracking-[0.06em] text-ink-soft">
                <b className="font-normal text-accent">01</b> LIGHT / The way a place reveals itself
              </span>
              <span className="flex gap-[15px] border-b border-line py-[13px] font-mono text-[8px] tracking-[0.06em] text-ink-soft">
                <b className="font-normal text-accent">02</b> FORM / The shape of what remains
              </span>
              <span className="flex gap-[15px] border-b border-line py-[13px] font-mono text-[8px] tracking-[0.06em] text-ink-soft">
                <b className="font-normal text-accent">03</b> PERSPECTIVE / A reason to look again
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default Philosophy;
