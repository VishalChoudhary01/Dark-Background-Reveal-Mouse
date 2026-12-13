import { motion, useReducedMotion } from "motion/react";
import { photos } from "../../data/gallery";
import CircularTextOrbit from "../ui/CircularTextOrbit";

function CircularOrbitSection() {
  const shouldReduceMotion = useReducedMotion();

  const revealTransition = {
    duration: shouldReduceMotion ? 0 : 0.78,
    ease: [0.22, 1, 0.36, 1],
  };

  return (
    <section
      id="closer-study"
      aria-labelledby="circular-orbit-title"
      className="relative overflow-hidden bg-paper px-[22px] py-[78px] text-ink transition-colors duration-[360ms] mobile:px-[clamp(24px,9.2vw,148px)] mobile:py-[clamp(92px,10vw,148px)]"
    >
      <div className="pointer-events-none absolute -right-[180px] top-[10%] size-[360px] rounded-full border border-line/35" />
      <div className="pointer-events-none absolute -right-[130px] top-[17%] size-[260px] rounded-full border border-line/25" />

      <div className="relative mx-auto grid max-w-[1440px] items-center gap-12 tablet:grid-cols-[0.88fr_1.12fr] tablet:gap-[clamp(32px,6vw,92px)]">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.24 }}
          transition={revealTransition}
          className="relative z-10 order-2 max-w-[520px] tablet:order-1"
        >
          <div className="mb-8 flex items-center gap-3 border-b border-line pb-[18px]">
            <span className="h-px w-[25px] bg-accent" />
            <p className="font-mono text-[8px] tracking-[0.14em] text-ink-muted">
              A CLOSER STUDY / VISUAL NOTE 01
            </p>
          </div>

          <p className="mb-5 font-mono text-[9px] tracking-[0.15em] text-accent">
            LIGHT / FORM / TEXTURE
          </p>

          <h2
            id="circular-orbit-title"
            className="font-display text-[clamp(46px,8vw,82px)] font-medium leading-[0.94] tracking-[-0.085em] text-ink"
          >
            Look closer.
            <br />
            <em className="font-serif font-normal text-accent">See more.</em>
          </h2>

          <p className="mt-7 max-w-[390px] text-[13px] leading-[1.95] text-ink-soft mobile:text-[14px]">
            The character of a place lives in its smallest details — the grain
            of a surface, the direction of light, the pause between forms.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-line pt-5">
            <a
              href="#gallery"
              className="group inline-flex items-center gap-3 border-b border-accent/60 pb-2 font-mono text-[8px] tracking-[0.12em] text-ink transition-colors duration-200 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              EXPLORE THE COLLECTION
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1 group-focus-visible:translate-x-1">
                ↗
              </span>
            </a>
            <span className="font-mono text-[8px] tracking-[0.1em] text-ink-muted">
              IMAGE / JOHNNY HO
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.9,
            delay: shouldReduceMotion ? 0 : 0.08,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative order-1 mx-auto w-full max-w-[510px] tablet:order-2 tablet:max-w-[min(100%,570px)]"
        >
          <CircularTextOrbit
            imageSrc={photos.corridor.src}
            imageAlt={photos.corridor.alt}
          />
        </motion.div>
      </div>

      <div className="relative mx-auto mt-12 flex max-w-[1440px] items-center justify-between border-t border-line pt-4 font-mono text-[7px] tracking-[0.12em] text-ink-muted mobile:mt-16 mobile:text-[8px]">
        <span>THE ART OF NOTICING</span>
        <span>360° / AN OPEN VISUAL JOURNAL</span>
      </div>
    </section>
  );
}

export default CircularOrbitSection;
