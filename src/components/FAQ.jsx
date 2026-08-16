import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { EASE_LUXE } from "../easing";

const faqs = [
  {
    question: "What does a project cost?",
    answer:
      "Every engagement is scoped individually. Identity programs typically begin at €18k, full brand worlds at €45k. We share a precise, fixed proposal after a first conversation — no surprises, ever.",
  },
  {
    question: "How long does it take?",
    answer:
      "An identity takes six to eight weeks. A complete brand world — identity, digital, film — runs ten to sixteen. We move deliberately; the calm in the work comes from the calm in the process.",
  },
  {
    question: "Do you work remotely?",
    answer:
      "Yes. Our studio is in Copenhagen, our clients are everywhere. We meet in person at the beginning and end of every project; everything in between happens in a quiet, well-run digital rhythm.",
  },
  {
    question: "Who will I work with?",
    answer:
      "The people you meet are the people who do the work. No hand-offs, no account layers — a partner and a small senior team stay with your project from first sketch to final delivery.",
  },
  {
    question: "What if we outgrow the work?",
    answer:
      "Good identities are built to stretch. Every system ships with clear principles and flexible components, and most of our clients return to us as retained partners as they scale.",
  },
];

function FAQItem({ item, index, isOpen, onToggle, reduceMotion }) {
  const questionId = `faq-q-${index}`;
  const answerId = `faq-a-${index}`;

  return (
    <motion.div
      className="faq-item"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ delay: index * 0.08, duration: 1, ease: EASE_LUXE }}
    >
      <motion.button
        type="button"
        className="faq-question"
        id={questionId}
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={answerId}
        whileHover={reduceMotion ? {} : { x: 12 }}
        transition={{ duration: 0.6, ease: EASE_LUXE }}
      >
        <motion.span
          className="faq-number"
          animate={{ scale: isOpen && !reduceMotion ? 1.4 : 1 }}
          transition={{ duration: 0.7, ease: EASE_LUXE }}
        >
          {String(index + 1).padStart(2, "0")}
        </motion.span>
        <span className="faq-question-text">{item.question}</span>
        {/* Plus → minus: the whole icon spins 180° while the vertical
            bar rotates a further 90°, folding into the horizontal bar */}
        <motion.span
          className="faq-icon"
          animate={{ rotate: isOpen && !reduceMotion ? 180 : 0 }}
          transition={{ duration: 0.7, ease: EASE_LUXE }}
        >
          <span className="faq-icon-bar" />
          <motion.span
            className="faq-icon-bar faq-icon-bar--v"
            initial={false}
            animate={{ rotate: isOpen ? 180 : 90 }}
            transition={{ duration: reduceMotion ? 0 : 0.7, ease: EASE_LUXE }}
          />
        </motion.span>
      </motion.button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            className="faq-answer"
            id={answerId}
            role="region"
            aria-labelledby={questionId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              height: { duration: reduceMotion ? 0 : 0.7, ease: EASE_LUXE },
              opacity: { duration: reduceMotion ? 0 : 0.5, ease: EASE_LUXE },
            }}
          >
            <p className="faq-answer-text">{item.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  return (
    <section className="faq">
      <div className="faq-inner">
        <motion.div
          className="faq-head"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1, ease: EASE_LUXE }}
        >
          <span className="faq-kicker">Common Questions</span>
          <span className="faq-note">Everything else — just ask</span>
        </motion.div>

        <div className="faq-list">
          {faqs.map((item, i) => (
            <FAQItem
              key={i}
              item={item}
              index={i}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
