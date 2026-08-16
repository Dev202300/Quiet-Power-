import { motion } from "framer-motion";
import { EASE_LUXE } from "../easing";

const sentences = [
  { text: "We Listen.", weight: "bold" },
  { text: "We Imagine.", weight: "light" },
  { text: "We Create.", weight: "bold" },
];

export default function Storytelling() {
  return (
    <section className="storytelling">
      <div className="storytelling-inner">
        {sentences.map((sentence, i) => (
          <Sentence
            key={i}
            text={sentence.text}
            weight={sentence.weight}
            index={i}
          />
        ))}
      </div>
    </section>
  );
}

function Sentence({ text, weight, index }) {
  return (
    <motion.div
      className={`storytelling-sentence storytelling-sentence--${weight}`}
      initial={{ opacity: 0, y: 60, filter: "blur(12px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-20% 0px" }}
      transition={{
        duration: 1.4,
        ease: EASE_LUXE,
        delay: index * 0.2,
      }}
    >
      <motion.h2
        className="storytelling-text"
        initial={{ scale: 0.95 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "-20% 0px" }}
        transition={{
          duration: 1.2,
          ease: EASE_LUXE,
          delay: index * 0.2,
        }}
      >
        {text}
      </motion.h2>
    </motion.div>
  );
}
