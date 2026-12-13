import { useId } from "react";
import { motion, useReducedMotion } from "motion/react";

const orbitCopy =
  "LIGHT  •  FORM  •  TEXTURE  •  PERSPECTIVE  •  " +
  "LIGHT  •  FORM  •  TEXTURE  •  PERSPECTIVE  •  " +
  "LIGHT  •  FORM  •  TEXTURE  •  PERSPECTIVE  •  " +
  "LIGHT  •  FORM  •  TEXTURE  •  PERSPECTIVE  •  ";

function CircularTextOrbit({ imageSrc, imageAlt }) {
  const generatedId = useId();
  const pathId = "orbit-" + generatedId.replace(/[^a-zA-Z0-9_-]/g, "");
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative aspect-square w-full select-none">
      {/* Stationary guide rings give the rotating type a clear circular track. */}
      <div className="pointer-events-none absolute inset-[4.5%] rounded-full border border-line/90" />
      <div className="pointer-events-none absolute inset-[12.5%] rounded-full border border-line/50" />

      {/* Only this SVG rotates. The image and its frame stay perfectly still. */}
      <motion.svg
        viewBox="0 0 500 500"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible text-accent"
        aria-hidden="true"
        initial={false}
        animate={{ rotate: shouldReduceMotion ? 0 : 360 }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { duration: 36, ease: "linear", repeat: Infinity }
        }
      >
        <defs>
          <path
            id={pathId}
            d="M 250 43 a 207 207 0 1 1 0 414 a 207 207 0 1 1 0 -414"
          />
        </defs>

        <text
          fill="currentColor"
          fontSize="11"
          fontFamily="DM Mono, monospace"
          fontWeight="400"
          letterSpacing="2.6"
        >
          <textPath
            href={"#" + pathId}
            startOffset="50%"
            textAnchor="middle"
            textLength="1210"
            lengthAdjust="spacing"
          >
            {orbitCopy}
          </textPath>
        </text>

        {/* The marker rotates with the typography to make the orbit legible. */}
        <circle cx="250" cy="43" r="4.2" fill="currentColor" />
        <circle cx="250" cy="43" r="8" fill="none" stroke="currentColor" strokeOpacity="0.32" strokeWidth="0.8" />
      </motion.svg>

      {/* The central photograph is isolated from the rotating SVG layer. */}
      <div className="absolute inset-[22%] overflow-hidden rounded-full border border-accent/50 bg-paper-deep p-[5px] shadow-[0_24px_70px_rgba(0,0,0,0.16)]">
        <div className="relative h-full w-full overflow-hidden rounded-full">
          <img
            src={imageSrc}
            alt={imageAlt}
            className="h-full w-full object-cover object-center"
            loading="lazy"
            decoding="async"
          />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(155deg,rgba(10,12,10,0.02)_18%,rgba(10,12,10,0.48)_100%)]" />
          <div className="absolute inset-x-0 bottom-[13%] text-center font-mono text-[7px] tracking-[0.15em] text-white/85 mobile:text-[8px]">
            FORM / 01
          </div>
        </div>
      </div>

      {/* Small fixed index marks sit outside the moving SVG. */}
      <span className="pointer-events-none absolute left-[3%] top-1/2 -translate-y-1/2 font-mono text-[7px] tracking-[0.12em] text-ink-muted [writing-mode:vertical-rl]">
        OBJECT / STUDY 01
      </span>
      <span className="pointer-events-none absolute right-[3%] top-1/2 -translate-y-1/2 font-mono text-[7px] tracking-[0.12em] text-ink-muted [writing-mode:vertical-rl]">
        360° / CONTINUOUS
      </span>
    </div>
  );
}

export default CircularTextOrbit;
