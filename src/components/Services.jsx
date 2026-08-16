import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import identity from "../assets/service-identity.png";
import direction from "../assets/service-direction.png";
import digital from "../assets/service-digital.png";
import film from "../assets/service-film.png";
import { EASE_LUXE } from "../easing";

const SERVICES = [
  {
    number: "01",
    title: "Brand Identity",
    image: identity,
    text: "Identity systems built to outlast trends — logotypes, typography, color, and the quiet rules that hold them together across every touchpoint.",
    tags: ["Logotype", "Typography", "Naming", "Guidelines"],
  },
  {
    number: "02",
    title: "Art Direction",
    image: direction,
    text: "Casting, styling, and image-making with a singular point of view. We build worlds around products — and then let them breathe.",
    tags: ["Campaigns", "Photography", "Set Design", "Styling"],
  },
  {
    number: "03",
    title: "Digital Design",
    image: digital,
    text: "Editorial websites and digital products with obsessive attention to rhythm, whitespace, and motion. Designed to feel inevitable.",
    tags: ["Web Design", "E-Commerce", "Prototyping", "Motion"],
  },
  {
    number: "04",
    title: "Film & Motion",
    image: film,
    text: "Quiet storytelling at twenty-four frames per second. Brand films, title sequences, and motion systems with cinematic restraint.",
    tags: ["Brand Films", "Direction", "Post-Production", "Sound"],
  },
];

function ServiceItem({ service, index, open, onToggle }) {
  const panelId = `service-panel-${index}`;

  return (
    <motion.div
      className="service-item"
      data-open={open}
      variants={{
        hidden: { opacity: 0, y: 36 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.9, ease: EASE_LUXE },
        },
      }}
    >
      <motion.button
        type="button"
        className="service-head"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
        whileHover={{ x: 8 }}
        transition={{ duration: 0.4, ease: EASE_LUXE }}
      >
        <motion.span
          className="service-number"
          animate={{ scale: open ? 1.1 : 1 }}
          transition={{ duration: 0.5, ease: EASE_LUXE }}
        >
          {service.number}
        </motion.span>
        <span className="service-title">{service.title}</span>
        <motion.span
          className="service-plus"
          aria-hidden="true"
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.6, ease: EASE_LUXE }}
        />
      </motion.button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            className="service-panel"
            id={panelId}
            role="region"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.7, ease: EASE_LUXE }}
          >
            <div className="service-body">
              <div className="service-copy">
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ delay: 0.15, duration: 0.7, ease: EASE_LUXE }}
                >
                  {service.text}
                </motion.p>
                <motion.ul
                  className="service-tags"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ delay: 0.25, duration: 0.7, ease: EASE_LUXE }}
                >
                  {service.tags.map((tag, i) => (
                    <motion.li
                      key={tag}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.3 + i * 0.08,
                        duration: 0.5,
                        ease: EASE_LUXE,
                      }}
                    >
                      {tag}
                    </motion.li>
                  ))}
                </motion.ul>
              </div>

              <motion.div
                className="service-image"
                initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.95, rotate: 1 }}
                transition={{ delay: 0.1, duration: 0.9, ease: EASE_LUXE }}
              >
                <motion.img
                  src={service.image}
                  alt={`${service.title} — Quiet Power Studio`}
                  loading="lazy"
                  decoding="async"
                  initial={{ scale: 1.1 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, duration: 1.2, ease: EASE_LUXE }}
                />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/**
 * Services — an editorial accordion. One card open at a time:
 * expanding one smoothly collapses the others.
 */
export default function Services() {
  const [openIndex, setOpenIndex] = useState(0);
  const listRef = useRef(null);
  const inView = useInView(listRef, { once: true, margin: "-15% 0px" });

  return (
    <section className="services">
      <motion.div
        className="services-head"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-12% 0px" }}
        transition={{ duration: 1, ease: EASE_LUXE }}
      >
        <h2 className="services-heading">What We Do</h2>
        <span className="services-count">(04) Disciplines</span>
      </motion.div>

      <motion.div
        className="service-list"
        ref={listRef}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.1 } },
        }}
      >
        {SERVICES.map((service, i) => (
          <ServiceItem
            key={service.number}
            service={service}
            index={i}
            open={openIndex === i}
            onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
          />
        ))}
      </motion.div>
    </section>
  );
}
