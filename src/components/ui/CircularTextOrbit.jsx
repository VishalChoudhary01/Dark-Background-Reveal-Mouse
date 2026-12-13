import { useId } from "react";
import { motion, useReducedMotion } from "motion/react";

const outerOrbitCopy =
  "LIGHT  •  FORM  •  TEXTURE  •  PERSPECTIVE  •  " +
  "LIGHT  •  FORM  •  TEXTURE  •  PERSPECTIVE  •  " +
  "LIGHT  •  FORM  •  TEXTURE  •  PERSPECTIVE  •  ";

const innerOrbitCopy =
  "NOTICE THE DETAILS  ·  FIND THE UNEXPECTED  ·  " +
  "NOTICE THE DETAILS  ·  FIND THE UNEXPECTED  ·  " +
  "NOTICE THE DETAILS  ·  FIND THE UNEXPECTED  ·  ";

function CircularTextOrbit({ imageSrc, imageAlt }) {
  const generatedId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const outerPathId = "orbit-outer-" + generatedId;
  const innerPathId = "orbit-inner-" + generatedId;
  const shouldReduceMotion = useReducedMotion();

  const outerMotion = shouldReduceMotion ? { rotate: 0 } : { rotate: 360 };
  const innerMotion = shouldReduceMotion ? { rotate: 0 } : { rotate: -360 };

  const outerTransition = shouldReduceMotion
    ? { duration: 0 }
    : { duration: 42, ease: "linear", repeat: Infinity };

  const innerTransition = shouldReduceMotion
    ? { duration: 0 }
    : { duration: 30, ease: "linear", repeat: Infinity };

  return (
    <div className="relative aspect-square w-full select-none">
      <div className="pointer-events-none absolute inset-[4.5%] rounded-full border border-line/90" />
      <div className="pointer-events-none absolute inset-[18%] rounded-full border border-line/55" />

      {/* Outer type travels clockwise. */}
      <motion.svg
        viewBox="0 0 500 500"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible text-accent"
        style={{ transformOrigin: "50% 50%" }}
        aria-hidden="true"
        initial={false}
        animate={outerMotion}
        transition={outerTransition}
      >
        <defs>
          <path
            id={outerPathId}
            d="M 250 35 a 215 215 0 1 1 0 430 a 215 215 0 1 1 0 -430"
          />
        </defs>
        <text fill="currentColor" fontSize="11" fontFamily="DM Mono, monospace" fontWeight="400" letterSpacing="2.6">
          <textPath href={"#" + outerPathId} startOffset="50%" textAnchor="middle" textLength="1320" lengthAdjust="spacing">
            {outerOrbitCopy}
          </textPath>
        </text>
        <circle cx="250" cy="35" r="4.2" fill="currentColor" />
        <circle cx="250" cy="35" r="8" fill="none" stroke="currentColor" strokeOpacity="0.32" strokeWidth="0.8" />
      </motion.svg>

      {/* Inner type travels counterclockwise at a different pace. */}
      <motion.svg
        viewBox="0 0 500 500"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible text-ink-muted"
        style={{ transformOrigin: "50% 50%" }}
        aria-hidden="true"
        initial={false}
        animate={innerMotion}
        transition={innerTransition}
      >
        <defs>
          <path
            id={innerPathId}
            d="M 250 86 a 164 164 0 1 1 0 328 a 164 164 0 1 1 0 -328"
          />
        </defs>
        <text fill="currentColor" fontSize="7.2" fontFamily="DM Mono, monospace" fontWeight="400" letterSpacing="1.15">
          <textPath href={"#" + innerPathId} startOffset="50%" textAnchor="middle" textLength="1000" lengthAdjust="spacing">
            {innerOrbitCopy}
          </textPath>
        </text>
        <circle cx="250" cy="86" r="3" fill="currentColor" />
      </motion.svg>

      {/* The photograph is isolated from both rotating SVG layers. */}
      <div className="absolute inset-[27%] overflow-hidden rounded-full border border-accent/50 bg-paper-deep p-[5px] shadow-[0_24px_70px_rgba(0,0,0,0.16)]">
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

      <span className="pointer-events-none absolute left-[3%] top-1/2 -translate-y-1/2 font-mono text-[7px] tracking-[0.12em] text-ink-muted [writing-mode:vertical-rl]">
        OBJECT / STUDY 01
      </span>
      <span className="pointer-events-none absolute right-[3%] top-1/2 -translate-y-1/2 font-mono text-[7px] tracking-[0.12em] text-ink-muted [writing-mode:vertical-rl]">
        DUAL ORBIT / 360°
      </span>
    </div>
  );
}

export default CircularTextOrbit;
