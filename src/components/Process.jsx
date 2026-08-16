import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { EASE_LUXE } from "../easing";

const steps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We listen deeply, research thoroughly, and immerse ourselves in your world — uncovering the essential truth that shapes everything.",
    detail: "Research & Immersion",
  },
  {
    number: "02",
    title: "Define",
    description:
      "Strategy crystallises into clarity. We distil the complex into a focused creative direction — precise, purposeful, unmistakable.",
    detail: "Strategy & Direction",
  },
  {
    number: "03",
    title: "Create",
    description:
      "Every pixel, every frame, every word is crafted with intention. Design becomes a quiet force — felt before it is seen.",
    detail: "Design & Production",
  },
  {
    number: "04",
    title: "Refine",
    description:
      "We remove until only the essential remains. The work is polished to its purest form — elegant, enduring, unmistakably yours.",
    detail: "Polish & Delivery",
  },
];

export default function Process() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.6", "end 0.4"],
  });

  // Progress line height (0% → 100%)
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section className="process" ref={containerRef}>
      <div className="process-inner">
        {/* Section header */}
        <motion.div
          className="process-head"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1, ease: EASE_LUXE }}
        >
          <span className="process-kicker">How We Work</span>
          <span className="process-count">04 Steps</span>
        </motion.div>

        {/* Timeline */}
        <div className="process-timeline">
          {/* Animated progress line */}
          <div className="process-line-track">
            <motion.div
              className="process-line-fill"
              style={{ height: lineHeight }}
            />
          </div>

          {/* Step cards */}
          {steps.map((step, i) => {
            const isLeft = i % 2 === 0;
            return (
              <ProcessStep
                key={step.number}
                step={step}
                index={i}
                isLeft={isLeft}
                scrollYProgress={scrollYProgress}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProcessStep({ step, index, isLeft, scrollYProgress }) {
  // Each step activates over a portion of the scroll
  const activateStart = index / steps.length;
  const activateEnd = Math.min((index + 1) / steps.length, 1);

  // Active highlight opacity
  const activeOpacity = useTransform(
    scrollYProgress,
    [
      Math.max(activateStart - 0.05, 0),
      activateStart,
      activateEnd,
      Math.min(activateEnd + 0.08, 1),
    ],
    [0.15, 1, 1, 0.15]
  );

  // Slide-in from alternating direction
  const xFrom = isLeft ? -80 : 80;
  const xTo = 0;

  return (
    <motion.div
      className={`process-step ${isLeft ? "process-step--left" : "process-step--right"}`}
      initial={{ opacity: 0, x: xFrom }}
      whileInView={{ opacity: 1, x: xTo }}
      viewport={{ once: true, margin: "-15% 0px" }}
      transition={{ duration: 0.9, ease: EASE_LUXE }}
    >
      {/* Node dot on the line */}
      <motion.div
        className="process-node"
        style={{ opacity: activeOpacity }}
      >
        <motion.div
          className="process-node-dot"
          style={{ opacity: activeOpacity }}
        />
      </motion.div>

      {/* Card */}
      <motion.div
        className="process-card"
        style={{ opacity: activeOpacity }}
      >
        <span className="process-card-number">{step.number}</span>
        <div className="process-card-content">
          <h3 className="process-card-title">{step.title}</h3>
          <p className="process-card-desc">{step.description}</p>
          <span className="process-card-detail">{step.detail}</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
