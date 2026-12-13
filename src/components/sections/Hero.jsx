import { useCallback, useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { photos } from "../../data/gallery";
import Photo from "../ui/Photo";
import Reveal from "../ui/Reveal";

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-4 shrink-0">
      <path d="M3.5 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Hero({ onImageReady, entered = false }) {
  const shouldReduceMotion = useReducedMotion();
  const heroImageRef = useRef(null);

  const markImageReady = useCallback(
    (image) => {
      if (!image) {
        onImageReady?.();
        return;
      }

      // Decode the already-downloaded hero image before revealing the page.
      if (image.naturalWidth > 0 && typeof image.decode === "function") {
        image.decode().catch(() => undefined).then(() => onImageReady?.());
      } else {
        // A failed image should never hold the loading screen open.
        onImageReady?.();
      }
    },
    [onImageReady]
  );

  useEffect(() => {
    const image = heroImageRef.current;
    if (image?.complete) markImageReady(image);
  }, [markImageReady]);

  const handleImageLoad = (event) => markImageReady(event.currentTarget);
  const handleImageError = () => onImageReady?.();

  return (
    <section
      className="relative grid min-h-[min(780px,calc(100svh-70px))] grid-cols-1 items-center gap-11 px-[22px] pb-[72px] pt-[65px] mobile:min-h-[min(780px,calc(100svh-76px))] mobile:gap-11 mobile:px-6 mobile:pb-[82px] mobile:pt-[76px] tablet:min-h-[min(780px,calc(100svh-86px))] tablet:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] tablet:gap-[clamp(38px,5.3vw,84px)] tablet:px-[clamp(30px,7vw,112px)] tablet:pb-[clamp(90px,9vw,138px)] tablet:pt-[clamp(68px,7.2vw,112px)]"
      id="top"
    >
      <div className="relative z-[2] w-full min-w-0">
        <Reveal active={entered}>
          <p className="flex items-center gap-3 font-mono text-[9px] leading-[1.55] tracking-[0.13em] text-ink-muted">
            <span className="inline-block h-px w-[25px] bg-current" />
            AN EDITORIAL WORLD OF LIGHT
          </p>
        </Reveal>
        <Reveal delay={0.08} active={entered}>
          <h1 className="mt-6 max-w-none font-display text-[clamp(60px,13.5vw,80px)] font-medium leading-[0.92] tracking-[-0.095em] text-ink mobile:mt-[31px] mobile:text-[clamp(68px,12vw,100px)] tablet:text-[clamp(66px,7.15vw,112px)] tablet:leading-[0.92] tablet:max-[1100px]:text-[clamp(58px,7.2vw,86px)]">
            See beyond
            <br />
            what meets
            <br />
            the <em className="font-serif font-normal tracking-[-0.075em] text-accent">eye.</em>
          </h1>
        </Reveal>
        <Reveal delay={0.16} active={entered}>
          <p className="mt-[27px] max-w-[500px] text-[13px] leading-[1.95] text-ink-soft mobile:text-[14px]">
            A visual exploration of light, form, texture, and the beauty
            hidden in ordinary moments.
          </p>
          <div className="mt-[34px] flex flex-col items-start gap-[15px] mobile:flex-row mobile:items-center mobile:gap-[19px]">
            <a
              className="inline-flex min-h-[49px] items-center justify-center gap-[22px] rounded-[3px] bg-[#272723] px-[18px] text-[11px] font-semibold text-[#f1efe8] transition-[transform,background-color,color] duration-[220ms] hover:-translate-y-[3px] hover:bg-[#45443d] dark:bg-[#c9b58f] dark:text-[#11130f] dark:hover:bg-[#dfcba5] dark:hover:text-[#080a07]"
              href="#gallery"
            >
              Explore the journal <ArrowIcon />
            </a>
            <span className="font-mono text-[8px] tracking-[0.07em] text-ink-muted">
              SCROLL SLOWLY. NOTICE MORE.
            </span>
          </div>
        </Reveal>
        <div className="mt-[42px] flex flex-col gap-[9px] border-t border-line pt-3.5 font-mono text-[7px] tracking-[0.09em] text-ink-muted mobile:mt-[52px] mobile:flex-row mobile:justify-between mobile:gap-[18px] tablet:mt-[clamp(60px,8vw,106px)]">
          <span>FIELD NOTES / 001</span>
          <span>26° / 48° — AN OPEN PERSPECTIVE</span>
        </div>
      </div>

      <Reveal
        className="relative w-full min-w-0"
        delay={0.12}
        y={34}
        active={entered}
      >
        <div className="relative h-[460px] w-full overflow-hidden bg-paper-deep mobile:h-[clamp(450px,85vw,650px)] tablet:h-[clamp(500px,55vw,710px)]">
          <Photo
            image={photos.hero}
            imageRef={heroImageRef}
            className="h-full w-full object-cover object-[50%_55%]"
            loading="eager"
            fetchPriority="high"
            sizes="(max-width: 720px) 100vw, 48vw"
            onLoad={handleImageLoad}
            onError={handleImageError}
          />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,9,0.28),transparent_29%,transparent_65%,rgba(10,10,9,0.54))]" />
          <div className="absolute left-[22px] right-[22px] top-[21px] flex justify-between gap-3 font-mono text-[8px] tracking-[0.11em] text-[rgba(250,247,237,0.78)]">
            <span>01 / ARCHITECTURE</span>
            <span>LIGHT STUDY</span>
          </div>
          <div className="absolute bottom-[23px] left-[22px] right-[22px] flex justify-between gap-3 font-mono text-[8px] tracking-[0.11em] text-[#f2eee3]">
            <span>THE QUIET PASSAGE</span>
            <span>JAPAN — 2026</span>
          </div>
        </div>
        <motion.div
          className="absolute bottom-[45px] left-[-8px] grid size-[72px] -translate-y-0 place-items-center rounded-full border border-accent bg-paper text-center font-mono text-[5px] tracking-[0.1em] text-accent transition-colors duration-[360ms] mobile:bottom-auto mobile:left-[-12px] mobile:top-1/2 mobile:size-[86px] mobile:-translate-y-1/2 tablet:left-[-44px] tablet:size-[94px]"
          animate={shouldReduceMotion ? undefined : { rotate: 360 }}
          transition={shouldReduceMotion ? undefined : { duration: 52, repeat: Infinity, ease: "linear" }}
        >
          <span className="max-w-[78px] leading-[1.8]">
            FORM FOLLOWS FEELING · FORM FOLLOWS FEELING ·
          </span>
        </motion.div>
        <span className="absolute bottom-[18%] right-[-13px] font-mono text-[6px] tracking-[0.12em] text-ink-muted [writing-mode:vertical-rl] mobile:right-[-27px] mobile:text-[7px]">
          AN EXERCISE IN SEEING
        </span>
      </Reveal>

      <div className="absolute bottom-[38px] right-[clamp(22px,4vw,62px)] hidden items-center gap-2.5 font-mono text-[8px] text-ink-muted tablet:flex" aria-hidden="true">
        <span>01</span>
        <span className="h-px w-[35px] bg-line" />
        <span>08</span>
      </div>
    </section>
  );
}

export default Hero;
