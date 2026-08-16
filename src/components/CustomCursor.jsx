import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * CustomCursor
 * A very subtle blurred halo that trails the pointer, plus a tiny precise dot.
 * The halo uses a soft spring for a calm, expensive feel.
 */
export default function CustomCursor() {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Halo — slow, heavy spring so it drifts behind the pointer
  const haloX = useSpring(mouseX, { stiffness: 120, damping: 18, mass: 0.6 });
  const haloY = useSpring(mouseY, { stiffness: 120, damping: 18, mass: 0.6 });

  // Dot — tight spring, nearly instant
  const dotX = useSpring(mouseX, { stiffness: 1200, damping: 60, mass: 0.2 });
  const dotY = useSpring(mouseY, { stiffness: 1200, damping: 60, mass: 0.2 });

  useEffect(() => {
    const onMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [mouseX, mouseY]);

  return (
    <div aria-hidden="true">
      <motion.div
        className="cursor-halo"
        style={{ x: haloX, y: haloY, translateX: "-50%", translateY: "-50%" }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.9, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.div
        className="cursor-dot"
        style={{ x: dotX, y: dotY, translateX: "-50%", translateY: "-50%" }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 0.5, scale: 1 }}
        transition={{ delay: 0.9, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}
