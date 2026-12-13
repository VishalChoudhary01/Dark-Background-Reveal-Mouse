import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { photos } from "../../data/gallery";

function ParallaxSection() {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Each layer moves at a different rate to create real depth while scrolling.
  const backgroundY = useTransform(scrollYProgress, [0, 1], [44, -44]);
  const atmosphereY = useTransform(scrollYProgress, [0, 1], [105, -105]);
  const architectureY = useTransform(scrollYProgress, [0, 1], [155, -155]);
  const foregroundY = useTransform(scrollYProgress, [0, 1], [205, -205]);
  const detailY = useTransform(scrollYProgress, [0, 1], [250, -250]);

  const parallaxStyle = (value) =>
    shouldReduceMotion ? undefined : { y: value };

  return (
    <section
      ref={sectionRef}
      className="relative isolate min-h-[760px] overflow-hidden bg-[#10120e] text-[#f1eee5] tablet:min-h-[900px]"
      aria-label="A layered study of perspective"
    >
      <motion.div
        className="absolute inset-[-8%] will-change-transform"
        style={parallaxStyle(backgroundY)}
      >
        <img
          src={photos.modernHouse.src}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-center opacity-55"
          loading="lazy"
          decoding="async"
        />
      </motion.div>

      <motion.div
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,10,8,0.86)_0%,rgba(8,10,8,0.42)_56%,rgba(8,10,8,0.2)_100%),linear-gradient(0deg,rgba(8,10,8,0.72),transparent_55%)]"
        style={parallaxStyle(atmosphereY)}
      />

      <motion.div
        className="pointer-events-none absolute -right-[8%] top-[9%] select-none font-display text-[clamp(110px,24vw,340px)] font-semibold leading-none tracking-[-0.12em] text-white/[0.055] will-change-transform"
        style={parallaxStyle(atmosphereY)}
        aria-hidden="true"
      >
        LUMA
      </motion.div>

      <div className="relative mx-auto grid min-h-[760px] max-w-[1600px] grid-cols-1 items-center gap-12 px-[22px] py-24 mobile:px-6 tablet:min-h-[900px] tablet:grid-cols-[0.9fr_1.1fr] tablet:gap-10 tablet:px-[clamp(40px,8vw,128px)]">
        <motion.div
          className="relative z-20 max-w-[530px] pt-16 will-change-transform tablet:pt-0"
          style={parallaxStyle(foregroundY)}
        >
          <p className="flex items-center gap-3 font-mono text-[9px] tracking-[0.14em] text-[#d5c09a]/80">
            <span className="h-px w-7 bg-current" />
            07 / 08 — BEYOND THE SURFACE
          </p>
          <h2 className="mt-8 font-display text-[clamp(58px,12vw,106px)] font-medium leading-[0.91] tracking-[-0.095em] text-[#f1eee5]">
            A different
            <br />
            kind of
            <br />
            <em className="font-serif font-normal text-[#c5ad83]">depth.</em>
          </h2>
          <p className="mt-7 max-w-[345px] text-[13px] leading-[1.9] text-white/70">
            Some things reveal themselves slowly. Move through the layers,
            follow the light, and let the perspective shift.
          </p>
          <div className="mt-10 flex items-center gap-4 font-mono text-[8px] tracking-[0.12em] text-white/55">
            <span className="h-px w-10 bg-[#c5ad83]/70" />
            SCROLL TO MOVE THROUGH THE FRAME
          </div>
        </motion.div>

        <div className="relative z-10 mx-auto h-[440px] w-full max-w-[600px] tablet:h-[650px]">
          <motion.div
            className="absolute right-[2%] top-[1%] h-[74%] w-[72%] overflow-hidden border border-white/25 bg-[#252b22] shadow-[0_35px_100px_rgba(0,0,0,0.34)] will-change-transform"
            style={parallaxStyle(architectureY)}
          >
            <img
              src={photos.mountain.src}
              alt="A mountain ridge rising above clouds in warm light"
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
            <span className="absolute right-4 top-4 font-mono text-[8px] tracking-[0.1em] text-white/75">LAYER / 02</span>
          </motion.div>

          <motion.div
            className="absolute bottom-[2%] left-[1%] h-[48%] w-[54%] overflow-hidden border-[5px] border-[#10120e] bg-[#d9d3c6] shadow-[0_28px_80px_rgba(0,0,0,0.42)] will-change-transform"
            style={parallaxStyle(foregroundY)}
          >
            <img
              src={photos.courtyard.src}
              alt="A quiet geometric courtyard with plants and sunlight"
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
            <span className="absolute bottom-3 left-3 font-mono text-[7px] tracking-[0.1em] text-white drop-shadow">LAYER / 03</span>
          </motion.div>

          <motion.div
            className="absolute -left-[2%] top-[12%] z-20 grid size-[92px] place-items-center rounded-full border border-[#c5ad83]/70 bg-[#10120e]/75 text-center font-mono text-[7px] leading-[1.8] tracking-[0.1em] text-[#d6c29d] backdrop-blur-sm tablet:-left-[5%] tablet:size-[112px] will-change-transform"
            style={parallaxStyle(detailY)}
          >
            <span>FORM<br />&amp;<br />FEELING</span>
          </motion.div>

          <motion.div
            className="absolute -bottom-[3%] right-[1%] z-20 h-[1px] w-[46%] origin-right bg-[#c5ad83]/80 will-change-transform"
            style={parallaxStyle(detailY)}
          />
          <span className="absolute bottom-[8%] right-[3%] z-20 font-mono text-[8px] tracking-[0.13em] text-white/65">
            FIG. 07 — LAYERS OF LIGHT
          </span>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-[22px] bottom-6 z-30 flex justify-between font-mono text-[7px] tracking-[0.12em] text-white/45 mobile:inset-x-6 mobile:text-[8px] tablet:inset-x-[clamp(40px,8vw,128px)]">
        <span>THE IMAGE IS NEVER JUST ONE THING</span>
        <span>08 / 08</span>
      </div>
    </section>
  );
}

export default ParallaxSection;
