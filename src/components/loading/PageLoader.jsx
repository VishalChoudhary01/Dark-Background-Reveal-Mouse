import { AnimatePresence, motion } from "motion/react";

function PageLoader({ visible, reducedMotion = false }) {
  const exitTransition = reducedMotion
    ? { duration: 0.12, ease: "linear" }
    : { duration: 0.3, ease: [0.22, 1, 0.36, 1] };

  return (
    <>
      <AnimatePresence initial={false}>
        {visible && (
          <motion.div
            key="luma-loader-surface"
            className="fixed inset-0 z-[65] bg-paper-raised"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={exitTransition}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <AnimatePresence initial={false}>
        {visible && (
          <motion.div
            key="luma-loader-content"
            className="pointer-events-none fixed inset-0 z-[75] flex items-center justify-center px-6 text-ink"
            initial={reducedMotion ? false : { opacity: 0, y: 7 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -5 }}
            transition={exitTransition}
            role="status"
            aria-live="polite"
            aria-label="Preparing Luma Field"
          >
            <div className="flex flex-col items-center text-center">
              <span className="relative grid size-[42px] place-items-center rounded-full border border-accent font-display text-[21px] font-semibold leading-none text-accent after:absolute after:inset-[5px] after:rounded-full after:border after:border-line after:content-['']">
                L
              </span>

              <span className="mt-[15px] font-display text-[10px] font-extrabold tracking-[0.19em] text-ink">
                LUMA FIELD
              </span>
              <span className="mt-[6px] font-mono text-[7px] tracking-[0.13em] text-ink-muted">
                AN OPEN VISUAL JOURNAL
              </span>

              <span className="mt-[27px] font-mono text-[7px] tracking-[0.16em] text-ink-muted">
                PREPARING YOUR VIEW
              </span>
              <span className="mt-[11px] block h-px w-[54px] overflow-hidden bg-line">
                {reducedMotion ? (
                  <span className="block h-px w-full bg-accent opacity-70" />
                ) : (
                  <motion.span
                    className="block h-px w-full origin-left bg-accent"
                    animate={{ scaleX: [0.18, 1, 0.18], opacity: [0.48, 1, 0.48] }}
                    transition={{ duration: 1.05, repeat: Infinity, ease: "easeInOut" }}
                  />
                )}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default PageLoader;
