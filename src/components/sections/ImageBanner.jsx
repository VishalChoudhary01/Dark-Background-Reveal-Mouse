import { motion, useReducedMotion } from "motion/react";
import { photos } from "../../data/gallery";
import Photo from "../ui/Photo";
import Reveal from "../ui/Reveal";

function ImageBanner() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      className="relative flex min-h-[570px] items-center overflow-hidden bg-[#22231f] px-[22px] py-16 text-[#f2eee4] mobile:min-h-[650px] mobile:px-6 mobile:py-[70px] tablet:min-h-[clamp(560px,66vw,830px)] tablet:px-[clamp(24px,9.2vw,148px)] tablet:py-[clamp(60px,8vw,120px)]"
      aria-label="Light changes everything"
    >
      <Photo
        image={photos.corridor}
        className="absolute inset-0 h-full w-full object-cover object-[center_45%]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,9,8,0.8),rgba(8,9,8,0.24)_70%,rgba(8,9,8,0.14)),linear-gradient(0deg,rgba(8,9,8,0.34),transparent_42%)]" />
      <div className="noise-overlay pointer-events-none absolute inset-0 opacity-[0.11]" />
      <div className="relative z-[1] max-w-[690px] pb-[25px]">
        <Reveal>
          <p className="flex items-center gap-3 font-mono text-[9px] leading-[1.55] tracking-[0.13em] text-[rgba(244,239,226,0.65)]">
            <span className="inline-block h-px w-[25px] bg-current" />
            LIGHT / SPACE / TIME
          </p>
          <h2 className="mt-8 font-display text-[clamp(58px,13vw,82px)] font-medium leading-[0.91] tracking-[-0.09em] text-[#f4f0e6] mobile:text-[clamp(62px,8.5vw,124px)]">
            Light changes
            <br />
            <em className="font-serif font-normal text-[#cfb991]">everything.</em>
          </h2>
          <p className="mt-7 max-w-[375px] text-[13px] leading-[1.9] text-[rgba(244,239,226,0.74)]">
            It shifts the weight of a room, redraws its edges, and makes
            familiar spaces feel entirely new.
          </p>
        </Reveal>
      </div>
      <motion.span
        className="absolute bottom-[26%] right-[22px] font-mono text-[8px] tracking-[0.12em] text-[rgba(244,239,226,0.62)] [writing-mode:vertical-rl] max-[559px]:hidden mobile:right-6"
        animate={shouldReduceMotion ? undefined : { y: [0, -7, 0] }}
        transition={shouldReduceMotion ? undefined : { duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        02° / THE QUALITY OF LIGHT
      </motion.span>
      <div className="absolute bottom-5 left-[22px] right-[22px] flex justify-between font-mono text-[7px] tracking-[0.1em] text-[rgba(244,239,226,0.58)] mobile:bottom-7 mobile:left-6 mobile:right-6 mobile:text-[8px]">
        <span>OBSERVE THE ORDINARY</span>
        <span>01 — 08</span>
      </div>
    </section>
  );
}

export default ImageBanner;
