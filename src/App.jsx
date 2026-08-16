import { useEffect, lazy, Suspense } from "react";
import Lenis from "lenis";
import { motion } from "framer-motion";
import CustomCursor from "./components/CustomCursor";
import Hero from "./components/Hero";
import { EASE_LUXE } from "./easing";

// Lazy-loaded below-fold sections — keeps the initial bundle small
const Showcase = lazy(() => import("./components/Showcase"));
const Clients = lazy(() => import("./components/Clients"));
const Works = lazy(() => import("./components/Works"));
const Stats = lazy(() => import("./components/Stats"));
const Services = lazy(() => import("./components/Services"));
const Process = lazy(() => import("./components/Process"));
const Storytelling = lazy(() => import("./components/Storytelling"));
const KPIs = lazy(() => import("./components/KPIs"));
const Pricing = lazy(() => import("./components/Pricing"));
const Testimonials = lazy(() => import("./components/Testimonials"));
const FAQ = lazy(() => import("./components/FAQ"));
const CTA = lazy(() => import("./components/CTA"));

// Module-scoped reference — avoids polluting the global scope
let lenisInstance = null;

export default function App() {
  // Lenis — buttery smooth scrolling that the parallax layers read from
  useEffect(() => {
    lenisInstance = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
    });

    let rafId;
    const raf = (time) => {
      lenisInstance.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenisInstance.destroy();
      lenisInstance = null;
    };
  }, []);

  return (
    <div className="page">
      <CustomCursor />

      <motion.header
        className="topbar"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 1, ease: EASE_LUXE }}
      >
        <span className="brand">Quiet Power®</span>
        <span>Art Direction — Design — Film</span>
      </motion.header>

      <main>
        <Hero />
        <Suspense fallback={null}>
          <Showcase />

          <section className="manifesto">
            <motion.p
              className="kicker"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ duration: 1, ease: EASE_LUXE }}
            >
              Our Belief
            </motion.p>
            <motion.p
              className="statement"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ delay: 0.15, duration: 1.2, ease: EASE_LUXE }}
            >
              We remove until only the essential remains —{" "}
              <em>design that whispers</em>, and is heard everywhere.
            </motion.p>
          </section>

          <Clients />
          <Works />
          <Stats />
          <Services />
          <Process />
          <Storytelling />
          <KPIs />
          <Pricing />
          <Testimonials />
          <FAQ />
          <CTA />
        </Suspense>
      </main>

      <motion.footer
        className="footer"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: EASE_LUXE }}
      >
        <span>© 2026 Quiet Power Studio</span>
        <a href="mailto:hello@quietpower.studio">hello@quietpower.studio</a>
        <span>Instagram — Vimeo</span>
      </motion.footer>
    </div>
  );
}
