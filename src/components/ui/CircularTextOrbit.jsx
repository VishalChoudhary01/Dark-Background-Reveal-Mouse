import { useId } from "react";
import { motion, useReducedMotion } from "motion/react";

const outerOrbitCopy =
  "LIGHT  •  FORM  •  TEXTURE  •  PERSPECTIVE  •  NOTICE  •  STILLNESS  •";
const innerOrbitCopy =
  "NOTICE THE DETAILS  ·  FIND THE UNEXPECTED  ·  FORM FOLLOWS FEELING";

function OrbitRing({ direction, duration, pathId, children, className }) {
  const shouldReduceMotion = useReducedMotion();
  const isClockwise = direction === "clockwise";

  return (
    <motion.div
      className={className}
      style={{
        transformOrigin: "50% 50%",
        willChange: shouldReduceMotion ? "auto" : "transform",
      }}
      initial={{ rotate: 0 }}
      animate={
        shouldReduceMotion
          ? { rotate: 0 }
          : { rotate: isClockwise ? [0, 360] : [0, -360] }
      }
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : {
              rotate: {
                duration,
                ease: "linear",
                repeat: Infinity,
                repeatType: "loop",
              },
            }
      }
      aria-hidden="true"
    >
      {children(pathId)}
    </motion.div>
  );
}

function CircularTextOrbit({ imageSrc, imageAlt }) {
  const generatedId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const outerPathId = "orbit-outer-" + generatedId;
  const innerPathId = "orbit-inner-" + generatedId;

  return (
    <div className="relative aspect-square w-full select-none">
      <div className="pointer-events-none absolute inset-[4.5%] rounded-full border border-line/90" />
      <div className="pointer-events-none absolute inset-[18%] rounded-full border border-line/55" />

      {/* The complete outer layer rotates clockwise as one independent plane. */}
      <OrbitRing
        direction="clockwise"
        duration={34}
        pathId={outerPathId}
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible text-accent"
      >
        {(id) => (
          <svg viewBox="0 0 500 500" className="h-full w-full overflow-visible">
            <defs>
              <path
                id={id}
                d="M 250 35 a 215 215 0 1 1 0 430 a 215 215 0 1 1 0 -430"
              />
            </defs>
            <text
              fill="currentColor"
              fontSize="11"
              fontFamily="DM Mono, monospace"
              fontWeight="400"
              letterSpacing="2.6"
            >
              <textPath href={"#" + id} startOffset="50%" textAnchor="middle" textLength="1050" lengthAdjust="spacing">
                {outerOrbitCopy}
              </textPath>
            </text>
            <circle cx="250" cy="35" r="4.2" fill="currentColor" />
            <circle cx="250" cy="35" r="8" fill="none" stroke="currentColor" strokeOpacity="0.32" strokeWidth="0.8" />
          </svg>
        )}
      </OrbitRing>

      {/* Inner typography and marker rotate counterclockwise at a separate speed. */}
      <OrbitRing
        direction="counterclockwise"
        duration={26}
        pathId={innerPathId}
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible text-ink-muted"
      >
        {(id) => (
          <svg viewBox="0 0 500 500" className="h-full w-full overflow-visible">
            <defs>
              <path
                id={id}
                d="M 250 86 a 164 164 0 1 1 0 328 a 164 164 0 1 1 0 -328"
              />
            </defs>
            <text
              fill="currentColor"
              fontSize="7.2"
              fontFamily="DM Mono, monospace"
              fontWeight="400"
              letterSpacing="1.15"
            >
              <textPath href={"#" + id} startOffset="50%" textAnchor="middle" textLength="720" lengthAdjust="spacing">
                {innerOrbitCopy}
              </textPath>
            </text>
            <circle cx="250" cy="86" r="3" fill="currentColor" />
            <circle cx="250" cy="86" r="6.5" fill="none" stroke="currentColor" strokeOpacity="0.28" strokeWidth="0.8" />
          </svg>
        )}
      </OrbitRing>

      {/* The dedicated architecture photograph stays fixed while both rings rotate. */}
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
