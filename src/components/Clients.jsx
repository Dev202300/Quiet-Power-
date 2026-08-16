import { motion } from "framer-motion";
import { EASE_LUXE } from "../easing";

/**
 * Client wordmarks — monochrome by default, each carries its own
 * --brand color that appears on hover. Typographic marks keep the
 * editorial aesthetic (no image assets needed).
 */
const CLIENTS = [
  { name: "MERIDIAN", brand: "#3B5BDB", style: { fontWeight: 700, letterSpacing: "0.18em" } },
  { name: "kova", brand: "#E8590C", style: { fontWeight: 800, letterSpacing: "-0.03em" } },
  { name: "ATELIER M", brand: "#2F9E44", style: { fontWeight: 400, letterSpacing: "0.34em" } },
  { name: "Opus®", brand: "#9C36B5", style: { fontWeight: 600, letterSpacing: "0.02em" } },
  { name: "HALDE", brand: "#E03131", style: { fontWeight: 900, letterSpacing: "0.08em" } },
  { name: "forme", brand: "#1971C2", style: { fontWeight: 500, letterSpacing: "0.22em" } },
  { name: "LUMEN&Co", brand: "#F08C00", style: { fontWeight: 700, letterSpacing: "0.04em" } },
  { name: "VESTIGE", brand: "#0CA678", style: { fontWeight: 600, letterSpacing: "0.3em" } },
];

function LogoSet({ hidden = false }) {
  return (
    <ul className="marquee-set" aria-hidden={hidden}>
      {CLIENTS.map((client) => (
        <li
          className="logo-item"
          key={client.name}
          style={{ "--brand": client.brand }}
        >
          <span className="logo-word" style={client.style}>
            {client.name}
          </span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Clients — an infinite, right-to-left logo marquee inside a clean
 * white container. The track holds two identical sets and translates
 * -50% for a seamless loop; hovering the marquee pauses the motion
 * and wakes each logo's brand color.
 */
export default function Clients() {
  return (
    <section className="clients">
      <motion.div
        className="clients-container"
        initial={{ opacity: 0, y: 48 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-12% 0px" }}
        transition={{ duration: 1.2, ease: EASE_LUXE }}
      >
        <div className="clients-head">
          <span>Selected Clients</span>
          <span>2016 — 2026</span>
        </div>

        <div className="clients-marquee" role="marquee" aria-label="Selected clients logo marquee">
          <div className="marquee-track">
            <LogoSet />
            <LogoSet hidden />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
