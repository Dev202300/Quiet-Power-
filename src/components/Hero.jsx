import { motion, useScroll, useTransform } from "framer-motion";
import { EASE_LUXE } from "../easing";

/**
 * Splits a word into individually masked letters so each one can
 * slide up + fade in with a stagger — the classic editorial reveal.
 */
function AnimatedWord({ word, lineDelay }) {
  return (
    <span className="line" aria-label={word}>
      {word.split("").map((char, i) => (
        <span className="letter-mask" key={i} aria-hidden="true">
          <motion.span
            className="letter"
            initial={{ y: "115%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{
              delay: lineDelay + i * 0.055,
              duration: 1.15,
              ease: EASE_LUXE,
            }}
          >
            {char}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  // Gentle parallax — the headline drifts up and quiets as you scroll away
  const { scrollY } = useScroll();
  const headlineY = useTransform(scrollY, [0, 900], [0, 140]);
  const heroOpacity = useTransform(scrollY, [0, 650], [1, 0]);

  return (
    <section className="hero">
      <motion.div style={{ y: headlineY, opacity: heroOpacity }}>
        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 1, ease: EASE_LUXE }}
        >
          Independent Creative Studio
        </motion.p>

        <h1 className="hero-headline">
          <AnimatedWord word="QUIET" lineDelay={0.55} />
          <AnimatedWord word="POWER" lineDelay={0.85} />
        </h1>

        <motion.div
          className="hero-meta"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 1, ease: EASE_LUXE }}
        >
          <span>Paris — Tokyo</span>
          <span>Est. 2016</span>
        </motion.div>
      </motion.div>

      <motion.div
        className="scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1.2, ease: EASE_LUXE }}
      >
        <span className="stem" />
        <span>Scroll</span>
      </motion.div>
    </section>
  );
}
