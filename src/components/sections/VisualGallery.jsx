import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { galleryItems } from "../../data/gallery";
import Reveal from "../ui/Reveal";

const galleryPlacements = {
  "01": "col-span-1 row-auto mobile:col-start-1 mobile:col-end-4 mobile:row-start-1 mobile:row-end-7 tablet:col-start-1 tablet:col-end-8 tablet:row-start-1 tablet:row-end-7",
  "02": "col-span-1 row-auto mobile:col-start-4 mobile:col-end-7 mobile:row-start-1 mobile:row-end-6 tablet:col-start-8 tablet:col-end-13 tablet:row-start-1 tablet:row-end-5",
  "03": "col-span-1 row-auto mobile:col-start-4 mobile:col-end-7 mobile:row-start-6 mobile:row-end-11 tablet:col-start-8 tablet:col-end-13 tablet:row-start-5 tablet:row-end-9",
  "04": "col-span-1 row-auto mobile:col-start-1 mobile:col-end-4 mobile:row-start-7 mobile:row-end-12 tablet:col-start-1 tablet:col-end-5 tablet:row-start-7 tablet:row-end-13",
  "05": "col-span-1 row-auto mobile:col-start-4 mobile:col-end-7 mobile:row-start-11 mobile:row-end-17 tablet:col-start-5 tablet:col-end-13 tablet:row-start-9 tablet:row-end-16",
  "06": "col-span-1 row-auto mobile:col-start-1 mobile:col-end-4 mobile:row-start-12 mobile:row-end-18 tablet:col-start-1 tablet:col-end-5 tablet:row-start-13 tablet:row-end-19",
  "07": "col-span-1 row-auto mobile:col-start-4 mobile:col-end-7 mobile:row-start-17 mobile:row-end-23 tablet:col-start-5 tablet:col-end-13 tablet:row-start-16 tablet:row-end-22",
  "08": "col-span-1 row-auto mobile:col-start-1 mobile:col-end-4 mobile:row-start-18 mobile:row-end-24 tablet:col-start-1 tablet:col-end-5 tablet:row-start-19 tablet:row-end-25",
  "09": "col-span-1 row-auto mobile:col-start-1 mobile:col-end-4 mobile:row-start-24 mobile:row-end-29 tablet:col-start-5 tablet:col-end-9 tablet:row-start-22 tablet:row-end-25",
  "10": "col-span-1 row-auto mobile:col-start-4 mobile:col-end-7 mobile:row-start-23 mobile:row-end-29 tablet:col-start-9 tablet:col-end-13 tablet:row-start-22 tablet:row-end-25",
};

const imagePositions = {
  "01": "object-[center_55%]",
  "02": "object-[center_50%]",
  "03": "object-[center_44%]",
  "04": "object-[center_56%]",
  "05": "object-[center_48%]",
  "06": "object-[center_52%]",
  "07": "object-[center_52%]",
  "08": "object-[center_56%]",
};

function GalleryImage({ image, className, shouldReduceMotion }) {
  // Keep the hover scale on its own MotionValue so it never competes with
  // the parent card's whileInView transform.
  const scale = useMotionValue(1);
  const smoothScale = useSpring(scale, {
    stiffness: 260,
    damping: 34,
    mass: 0.62,
  });

  return (
    <motion.img
      src={image.src}
      alt={image.alt}
      loading="lazy"
      decoding="async"
      draggable={false}
      className={className}
      style={{
        scale: smoothScale,
        willChange: "transform",
        backfaceVisibility: "hidden",
      }}
      onHoverStart={() => {
        if (!shouldReduceMotion) scale.set(1.045);
      }}
      onHoverEnd={() => scale.set(1)}
    />
  );
}

function VisualGallery() {
  const shouldReduceMotion = useReducedMotion();
  const total = String(galleryItems.length).padStart(2, "0");

  return (
    <section className="bg-paper px-[22px] py-[76px] transition-colors duration-[360ms] mobile:px-[clamp(24px,9.2vw,148px)] mobile:py-[clamp(82px,9vw,142px)]" id="gallery">
      <div className="flex items-center justify-between border-b border-line pb-[18px]">
        <p className="flex items-center gap-3 font-mono text-[9px] leading-[1.55] tracking-[0.13em] text-ink-muted">
          <span className="inline-block h-px w-[25px] bg-current" />
          A CURATED COLLECTION
        </p>
        <span className="font-mono text-[8px] tracking-[0.1em] text-ink-muted">02 / 08</span>
      </div>

      <div className="flex flex-col items-start justify-between gap-[23px] py-[42px] mobile:gap-[23px] mobile:py-[clamp(52px,6vw,82px)] tablet:flex-row tablet:items-end tablet:gap-[42px] tablet:pb-[clamp(42px,5vw,68px)]">
        <Reveal>
          <h2 className="font-display text-[clamp(43px,11vw,64px)] font-medium leading-[0.98] tracking-[-0.085em] text-ink mobile:text-[clamp(46px,6vw,86px)]">
            Different surfaces.
            <br />
            <em className="font-serif font-normal text-accent">One point of view.</em>
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="max-w-[440px] pb-[5px] tablet:max-w-[290px]">
          <p className="text-[12px] leading-[1.95] text-ink-soft">
            A collection of moments, materials and places. Each image is an
            invitation to look a little closer.
          </p>
          <span className="mt-[23px] block font-mono text-[8px] tracking-[0.1em] text-ink-muted">
            {total} IMAGES / SELECTED JOURNAL
          </span>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-3.5 mobile:grid-cols-6 mobile:auto-rows-[38px] mobile:gap-3 tablet:grid-cols-12 tablet:auto-rows-[clamp(28px,3.4vw,48px)] tablet:gap-3.5">
        {galleryItems.map((item, index) => (
          <motion.article
            className={"group relative min-h-0 min-w-0 overflow-hidden " + galleryPlacements[item.id]}
            key={item.id}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.72,
              delay: shouldReduceMotion ? 0 : (index % 4) * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className={"relative aspect-[1.05] min-h-0 w-full overflow-hidden bg-paper-deep mobile:aspect-auto mobile:h-full " + (["02", "05", "08"].includes(item.id) ? "max-[559px]:aspect-[1.2]" : "")}>
              <GalleryImage
                image={item.image}
                shouldReduceMotion={shouldReduceMotion}
                className={"block h-full w-full object-cover " + (imagePositions[item.id] || "object-center")}
              />
              <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(8,9,7,0.76),rgba(8,9,7,0.04)_58%)]" />
              <span className="absolute left-[17px] top-[15px] font-mono text-[8px] tracking-[0.1em] text-[rgba(255,252,242,0.82)]">
                {item.id} / {total}
              </span>
              <span
                className="absolute right-[17px] top-4 grid size-[31px] translate-y-[5px] place-items-center rounded-full border border-[rgba(255,255,255,0.42)] text-white opacity-0 transition-[opacity,transform] duration-[220ms] group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 max-[559px]:translate-y-0 max-[559px]:opacity-100"
                aria-hidden="true"
              >
                ↗
              </span>
              <div className="absolute bottom-[17px] left-[18px] right-[18px] text-[#f5f1e7]">
                <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-[rgba(245,241,231,0.72)]">
                  {item.category}
                </span>
                <h3 className="mt-[7px] font-display text-[21px] font-medium leading-[1.08] tracking-[-0.055em] mobile:text-[clamp(17px,1.7vw,24px)]">
                  {item.title}
                </h3>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
      <div className="mt-6 flex flex-col gap-[9px] border-t border-line pt-[15px] font-mono text-[7px] tracking-[0.09em] text-ink-muted mobile:flex-row mobile:justify-between mobile:gap-[18px] mobile:text-[8px]">
        <span>AN OPEN ARCHIVE OF VISUAL CURIOSITIES</span>
        <span>10 FRAMES / LOOK CLOSER ↓</span>
      </div>
    </section>
  );
}

export default VisualGallery;
