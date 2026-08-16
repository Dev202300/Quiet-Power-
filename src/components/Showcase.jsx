import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import preview from "../assets/project-preview.png";
import { EASE_LUXE } from "../easing";

/**
 * Showcase
 * A huge project preview that overlaps the bottom edge of the hero.
 * - Entrance: fades up while the image scales down from 1.3 -> 1 (image scale)
 * - Scroll: inner image drifts on a parallax layer inside the clipped frame
 */
export default function Showcase() {
  const frameRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });

  // Parallax — the photo moves slower than the frame while scrolling
  const parallaxY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section className="showcase">
      <motion.div
        ref={frameRef}
        className="showcase-frame"
        initial={{ opacity: 0, y: 90 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-8% 0px" }}
        transition={{ duration: 1.3, ease: EASE_LUXE }}
      >
        <motion.img
          src={preview}
          alt="Editorial campaign — flowing cream garment in a sunlit concrete space"
          style={{ y: parallaxY }}
          fetchPriority="high"
          decoding="async"
          initial={{ scale: 1.3 }}
          whileInView={{ scale: 1.12 }}
          viewport={{ once: true, margin: "-8% 0px" }}
          transition={{ duration: 1.6, ease: EASE_LUXE }}
        />
      </motion.div>

      <motion.div
        className="showcase-caption"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.35, duration: 1, ease: EASE_LUXE }}
      >
        <span>Maison — SS26 Campaign</span>
        <span>Art Direction / Photography</span>
      </motion.div>
    </section>
  );
}
