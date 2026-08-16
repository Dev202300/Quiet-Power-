import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { EASE_LUXE } from "../easing";

export default function CTA() {
  const reduceMotion = useReducedMotion();
  const buttonRef = useRef(null);

  // Magnetic pull — the button leans gently toward the cursor
  const magnetX = useMotionValue(0);
  const magnetY = useMotionValue(0);
  const springX = useSpring(magnetX, { stiffness: 120, damping: 14, mass: 0.4 });
  const springY = useSpring(magnetY, { stiffness: 120, damping: 14, mass: 0.4 });

  const handleMagnet = (e) => {
    if (reduceMotion || !buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    magnetX.set(dx * 0.35);
    magnetY.set(dy * 0.35);
  };

  const releaseMagnet = () => {
    magnetX.set(0);
    magnetY.set(0);
  };

  return (
    <section className="cta">
      {/* Slow-drifting gradient field */}
      <div className="cta-gradient" aria-hidden="true">
        <span className="cta-blob cta-blob--1" />
        <span className="cta-blob cta-blob--2" />
        <span className="cta-blob cta-blob--3" />
      </div>

      <div className="cta-inner">
        <motion.span
          className="cta-kicker"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 1, ease: EASE_LUXE }}
        >
          Ready When You Are
        </motion.span>

        <h2 className="cta-title">
          <motion.span
            className="cta-title-line"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15% 0px" }}
            transition={{ delay: 0.12, duration: 1.2, ease: EASE_LUXE }}
          >
            Let's Build
          </motion.span>
          <motion.span
            className="cta-title-line cta-title-line--em"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15% 0px" }}
            transition={{ delay: 0.24, duration: 1.2, ease: EASE_LUXE }}
          >
            Something Quiet
          </motion.span>
        </h2>

        <motion.div
          className="cta-action"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ delay: 0.4, duration: 1, ease: EASE_LUXE }}
        >
          <div
            className="cta-magnet-zone"
            onMouseMove={handleMagnet}
            onMouseLeave={releaseMagnet}
          >
            <motion.a
              ref={buttonRef}
              href="mailto:hello@quietpower.studio"
              className="cta-button"
              style={{ x: springX, y: springY }}
            >
              <span className="cta-button-glow" aria-hidden="true" />
              <span className="cta-button-label">Start a Project</span>
            </motion.a>
          </div>

          <span className="cta-hint">hello@quietpower.studio</span>
        </motion.div>
      </div>
    </section>
  );
}
