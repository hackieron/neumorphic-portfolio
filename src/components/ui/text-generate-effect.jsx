// Text Generate Effect, adapted from Aceternity UI (https://ui.aceternity.com/components/text-generate-effect).
// Changes: plain JSX, uses framer-motion (already in the project) instead of
// the `motion` package, inherits colour and size from its parent, keeps the
// sentence readable by screen readers, and shows it at once for "reduce motion".
import { useEffect } from "react";
import { motion, stagger, useAnimate, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export function TextGenerateEffect({ words, className, filter = true, duration = 0.5, delay = 0 }) {
  const [scope, animate] = useAnimate();
  const reduceMotion = useReducedMotion();
  const wordsArray = words.split(" ");

  useEffect(() => {
    animate(
      "span",
      { opacity: 1, filter: filter ? "blur(0px)" : "none" },
      reduceMotion
        ? { duration: 0 }
        : { duration, delay: stagger(0.06, { startDelay: delay }) }
    );
  }, [animate, filter, duration, delay, reduceMotion]);

  return (
    <p className={cn(className)} aria-label={words}>
      <motion.span ref={scope} aria-hidden="true">
        {wordsArray.map((word, idx) => (
          <motion.span
            key={word + idx}
            className="opacity-0"
            style={{ filter: filter ? "blur(10px)" : "none", display: "inline-block" }}
          >
            {word}&nbsp;
          </motion.span>
        ))}
      </motion.span>
    </p>
  );
}
