import { motion, useReducedMotion } from "motion/react";

function Reveal({
  children,
  className = "",
  delay = 0,
  y = 28,
  once = true,
  active,
}) {
  const shouldReduceMotion = useReducedMotion();
  const controlledByPageEntry = typeof active === "boolean";

  return (
    <motion.div
      className={className}
      initial={
        shouldReduceMotion || controlledByPageEntry
          ? false
          : { opacity: 0, y }
      }
      animate={
        controlledByPageEntry
          ? shouldReduceMotion || active
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y }
          : undefined
      }
      whileInView={
        controlledByPageEntry ? undefined : { opacity: 1, y: 0 }
      }
      viewport={{ once, amount: 0.16 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.78,
        delay: shouldReduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

export default Reveal;
