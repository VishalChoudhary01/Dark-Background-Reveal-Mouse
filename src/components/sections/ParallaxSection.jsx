import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { photos } from "../../data/gallery";

const architectureImage = photos.courtyard.src;

function ParallaxSection() {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // One photograph is repeated as aligned, clipped planes. Moving the planes
  // apart reveals the same architectural scene beneath them, rather than
  // introducing unrelated photos that break the sense of place.
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.035, 1.16]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "-5%"]);
  const leftPlaneX = useTransform(
    scrollYProgress,
    [0, 0.18, 0.62, 1],
    ["0%", "0%", "-36%", "-36%"]
  );
  const rightPlaneX = useTransform(
    scrollYProgress,
    [0, 0.18, 0.62, 1],
    ["0%", "0%", "36%", "36%"]
  );
  const ceilingPlaneY = useTransform(
    scrollYProgress,
    [0, 0.2, 0.62, 1],
    ["0%", "0%", "-30%", "-30%"]
  );
  const floorPlaneY = useTransform(
    scrollYProgress,
    [0, 0.2, 0.62, 1],
    ["0%", "0%", "31%", "31%"]
  );
  const openingOpacity = useTransform(
    scrollYProgress,
    [0, 0.16, 0.46, 0.68, 1],
    [0.7, 0.58, 0.3, 0.12, 0.08]
  );
  const openingTitleY = useTransform(
    scrollYProgress,
    [0, 0.2, 0.58],
    [42, 0, -34]
  );
  const openingTitleOpacity = useTransform(
    scrollYProgress,
    [0, 0.12, 0.34, 0.58],
    [0, 1, 1, 0]
  );
  const finalTitleY = useTransform(
    scrollYProgress,
    [0.48, 0.74, 1],
    [55, 0, -12]
  );
  const finalTitleOpacity = useTransform(
    scrollYProgress,
    [0.48, 0.68, 0.86, 1],
    [0, 1, 1, 1]
  );
  const detailOpacity = useTransform(
    scrollYProgress,
    [0.28, 0.48, 0.8, 1],
    [0, 1, 1, 0.8]
  );

  const scrollStyle = (style) => (shouldReduceMotion ? undefined : style);

  return (
    <section
      ref={sectionRef}
      className={
        shouldReduceMotion
          ? "relative bg-[#080a08]"
          : "relative h-[200svh] bg-[#080a08] mobile:h-[260svh] tablet:h-[300svh]"
      }
      aria-label="A layered architectural study of light"
    >
      <div
        className={
          shouldReduceMotion
            ? "relative min-h-svh overflow-hidden"
            : "sticky top-0 h-svh min-h-[540px] overflow-hidden"
        }
      >
        {/* The complete environment remains visible beneath every moving plane. */}
        <motion.div
          className="absolute inset-[-8%] will-change-transform"
          style={scrollStyle({ scale: imageScale, y: imageY })}
        >
          <img
            src={architectureImage}
            alt={photos.courtyard.alt}
            className="h-full w-full object-cover object-center"
            loading="lazy"
            decoding="async"
          />
        </motion.div>

        {/* Aligned photo masks behave like architectural shutters opening. */}
        {!shouldReduceMotion && (
          <>
            <motion.img
              src={architectureImage}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-[-8%] hidden h-[116%] w-[116%] object-cover object-center will-change-transform max-[559px]:block"
              style={{
                x: leftPlaneX,
                y: imageY,
                scale: imageScale,
                clipPath: "polygon(0 0, 29% 0, 29% 100%, 0 100%)",
              }}
            />
            <motion.img
              src={architectureImage}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-[-8%] hidden h-[116%] w-[116%] object-cover object-center will-change-transform max-[559px]:block"
              style={{
                x: rightPlaneX,
                y: imageY,
                scale: imageScale,
                clipPath: "polygon(71% 0, 100% 0, 100% 100%, 71% 100%)",
              }}
            />
            <motion.img
              src={architectureImage}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-[-8%] hidden h-[116%] w-[116%] object-cover object-center will-change-transform mobile:block"
              style={{
                x: leftPlaneX,
                y: imageY,
                scale: imageScale,
                clipPath: "polygon(0 0, 27% 0, 27% 100%, 0 100%)",
              }}
            />
            <motion.img
              src={architectureImage}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-[-8%] hidden h-[116%] w-[116%] object-cover object-center will-change-transform mobile:block"
              style={{
                x: rightPlaneX,
                y: imageY,
                scale: imageScale,
                clipPath: "polygon(73% 0, 100% 0, 100% 100%, 73% 100%)",
              }}
            />
            <motion.img
              src={architectureImage}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-[-8%] hidden h-[116%] w-[116%] object-cover object-center will-change-transform mobile:block"
              style={{
                y: ceilingPlaneY,
                x: "0%",
                scale: imageScale,
                clipPath: "polygon(0 0, 100% 0, 100% 18%, 0 18%)",
              }}
            />
            <motion.img
              src={architectureImage}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-[-8%] hidden h-[116%] w-[116%] object-cover object-center will-change-transform mobile:block"
              style={{
                y: floorPlaneY,
                x: "0%",
                scale: imageScale,
                clipPath: "polygon(0 82%, 100% 82%, 100% 100%, 0 100%)",
              }}
            />
          </>
        )}

        {/* A restrained dark treatment protects the editorial text and adds depth. */}
        <motion.div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(6,8,7,0.82)_0%,rgba(6,8,7,0.4)_48%,rgba(6,8,7,0.12)_100%),linear-gradient(0deg,rgba(6,8,7,0.7),transparent_55%)]"
          style={scrollStyle({ opacity: openingOpacity })}
        />

        <div className="pointer-events-none absolute inset-0 border-y border-white/10" />
        <div className="pointer-events-none absolute inset-x-[22px] top-[22px] z-30 flex items-center justify-between gap-4 rounded-[3px] border border-white/20 bg-[rgba(8,10,9,0.44)] px-3.5 py-3 font-mono text-[7px] tracking-[0.13em] text-white/80 shadow-[0_16px_48px_rgba(0,0,0,0.2)] backdrop-blur-xl backdrop-saturate-150 mobile:inset-x-6 mobile:top-7 mobile:px-4 mobile:text-[8px] tablet:inset-x-[clamp(40px,8vw,128px)]">
          <span>07 / 08 — AN ARCHITECTURAL STUDY</span>
          <span className="shrink-0 text-right text-[#d5c09a]">COURTYARD STUDY / 01</span>
        </div>

        <motion.div
          className="absolute left-[22px] top-[22%] z-20 w-[calc(100%-44px)] max-w-[560px] rounded-[4px] border border-white/20 bg-[rgba(8,10,9,0.46)] p-5 shadow-[0_24px_70px_rgba(0,0,0,0.26)] backdrop-blur-xl backdrop-saturate-150 mobile:left-6 mobile:top-[24%] mobile:w-[min(560px,calc(100%-48px))] mobile:p-7 tablet:left-[clamp(40px,8vw,128px)] tablet:p-8"
          style={scrollStyle({
            y: openingTitleY,
            opacity: openingTitleOpacity,
          })}
        >
          <p className="mb-6 flex items-center gap-3 font-mono text-[8px] tracking-[0.15em] text-[#d5c09a] mobile:text-[9px]">
            <span className="h-px w-7 bg-current" />
            FORM / LIGHT / STILLNESS
          </p>
          <h2 className="font-display text-[clamp(54px,11vw,100px)] font-medium leading-[0.9] tracking-[-0.095em] text-[#f1eee5] tablet:text-[clamp(72px,8.6vw,122px)]">
            Space is
            <br />
            shaped by
            <br />
            <em className="font-serif font-normal text-[#c5ad83]">light.</em>
          </h2>
          <p className="mt-6 max-w-[320px] text-[12px] leading-[1.9] text-white/70 mobile:text-[13px]">
            A quiet study of solid forms, open space, and the shadows between them.
          </p>
        </motion.div>

        <motion.div
          className="absolute bottom-[15%] right-[22px] z-20 w-[calc(100%-44px)] max-w-[430px] rounded-[4px] border border-white/20 bg-[rgba(8,10,9,0.46)] p-5 text-right shadow-[0_24px_70px_rgba(0,0,0,0.26)] backdrop-blur-xl backdrop-saturate-150 mobile:right-6 mobile:w-[min(430px,calc(100%-48px))] mobile:p-7 tablet:right-[clamp(40px,8vw,128px)] tablet:p-8"
          style={scrollStyle({
            y: finalTitleY,
            opacity: finalTitleOpacity,
          })}
        >
          <p className="font-mono text-[8px] tracking-[0.14em] text-[#d5c09a]">
            THE VIEW OPENS
          </p>
          <h3 className="mt-5 font-display text-[clamp(38px,7vw,74px)] font-medium leading-[0.95] tracking-[-0.08em] text-[#f1eee5]">
            Look closer.
            <br />
            <em className="font-serif font-normal text-[#c5ad83]">See further.</em>
          </h3>
          <p className="ml-auto mt-5 max-w-[280px] text-[11px] leading-[1.8] text-white/65">
            The same place, seen from another point of view.
          </p>
        </motion.div>

        <motion.div
          className="pointer-events-none absolute bottom-[8%] left-[22px] z-30 rounded-[3px] border border-white/15 bg-[rgba(8,10,9,0.38)] px-3.5 py-2.5 font-mono text-[7px] tracking-[0.12em] text-white/75 shadow-[0_12px_36px_rgba(0,0,0,0.18)] backdrop-blur-lg mobile:left-6 mobile:text-[8px] tablet:left-[clamp(40px,8vw,128px)]"
          style={scrollStyle({ opacity: detailOpacity })}
        >
          <span className="block">CONCRETE / SHADOW / OPENING</span>
          <span className="mt-2 block text-[#d5c09a]">SCROLL TO REVEAL THE SPACE ↓</span>
        </motion.div>

        <div className="pointer-events-none absolute bottom-7 right-[22px] z-30 rounded-[3px] border border-white/15 bg-[rgba(8,10,9,0.38)] px-3 py-2 font-mono text-[7px] tracking-[0.13em] text-white/75 shadow-[0_12px_36px_rgba(0,0,0,0.18)] backdrop-blur-lg mobile:right-6 mobile:text-[8px] tablet:right-[clamp(40px,8vw,128px)]">
          PHOTOGRAPHY / MIGUEL PICQ
        </div>
      </div>
    </section>
  );
}

export default ParallaxSection;
