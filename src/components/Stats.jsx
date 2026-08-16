import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import { EASE_LUXE } from "../easing";

const STATS = [
  { value: 128, suffix: "", label: "Projects Completed" },
  { value: 34, suffix: "", label: "Design Awards" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
  { value: 9, suffix: "", label: "Years of Practice", pad: 2 },
];

/**
 * Counter — eases from 0 to the target once the section enters the
 * viewport. Uses framer-motion's animate() with the shared luxe ease.
 */
function Counter({ value, pad = 0, suffix = "", start, delay = 0 }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!start) return;
    const controls = animate(0, value, {
      duration: 2.4,
      delay,
      ease: EASE_LUXE,
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [start, value, delay]);

  const text = String(display).padStart(pad, "0");

  return (
    <span className="stat-value" aria-label={`${value}${suffix}`}>
      {text}
      {suffix && <span className="stat-suffix">{suffix}</span>}
    </span>
  );
}

/**
 * Stats — a quiet white band of animated numbers.
 * Each card reveals through a blur + fade, then counts upward.
 */
export default function Stats() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-25% 0px" });

  return (
    <section className="stats" ref={sectionRef}>
      <div className="stats-inner">
        <motion.div
          className="stats-head"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: EASE_LUXE }}
        >
          <span className="stats-kicker">Studio in Numbers</span>
          <span className="stats-note">Measured quietly, delivered loudly</span>
        </motion.div>

        <div className="stats-grid">
          {STATS.map((stat, i) => (
            <motion.div
              className="stat-item"
              key={stat.label}
              initial={{ opacity: 0, y: 32, filter: "blur(14px)" }}
              animate={
                inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}
              }
              transition={{
                delay: 0.15 + i * 0.14,
                duration: 1.15,
                ease: EASE_LUXE,
              }}
            >
              <Counter
                value={stat.value}
                suffix={stat.suffix}
                pad={stat.pad}
                start={inView}
                delay={0.35 + i * 0.14}
              />
              <span className="stat-label">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
