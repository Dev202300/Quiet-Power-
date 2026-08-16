import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import noir from "../assets/work-noir.png";
import villa from "../assets/work-villa.png";
import hana from "../assets/work-hana.png";
import fjord from "../assets/work-fjord.png";
import { EASE_LUXE } from "../easing";

const PROJECTS = [
  {
    image: noir,
    title: "Maison Noir",
    category: "Fashion Campaign",
    year: "2026",
    tech: ["Art Direction", "Photography", "Film"],
  },
  {
    image: villa,
    title: "Villa Ombra",
    category: "Architecture",
    year: "2025",
    tech: ["Creative Direction", "CGI", "Print"],
  },
  {
    image: hana,
    title: "Hana Skin",
    category: "Beauty",
    year: "2025",
    tech: ["Packaging", "Art Direction", "E-Commerce"],
  },
  {
    image: fjord,
    title: "Fjord Audio",
    category: "Product",
    year: "2024",
    tech: ["Industrial Design", "3D", "Digital"],
  },
];

/* Staggered text fade for the floating metadata */
const cardVariants = {
  hidden: { opacity: 0, y: 90, scale: 0.94 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 1.2, ease: EASE_LUXE, staggerChildren: 0.12 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE_LUXE } },
};

function ProjectCard({ project, index }) {
  const cardRef = useRef(null);

  /* Magnetic hover — metadata drifts gently toward the cursor,
     the image counter-drifts for depth. Springs keep it calm. */
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const metaX = useSpring(mx, { stiffness: 140, damping: 18, mass: 0.5 });
  const metaY = useSpring(my, { stiffness: 140, damping: 18, mass: 0.5 });
  const imgX = useTransform(metaX, (v) => v * -0.35);
  const imgY = useTransform(metaY, (v) => v * -0.35);

  const onMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mx.set(x * 22);
    my.set(y * 14);
  };

  const onMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.article
      ref={cardRef}
      className="work-card"
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-12% 0px" }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      {/* Zoom wrapper (CSS hover) around magnetically-translated image */}
      <div className="work-media">
        <div className="work-zoom">
          <motion.img
            src={project.image}
            alt={`${project.title} — ${project.category}`}
            style={{ x: imgX, y: imgY, scale: 1.06 }}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="work-scrim" />
      </div>

      {/* Floating metadata — magnetic layer */}
      <motion.div className="work-meta" style={{ x: metaX, y: metaY }}>
        <motion.div className="work-top" variants={fadeUp}>
          <span className="work-chip">{project.category}</span>
          <span className="work-year">{project.year}</span>
        </motion.div>

        <div className="work-bottom">
          <div className="work-titleblock">
            <motion.span className="work-index" variants={fadeUp}>
              {String(index + 1).padStart(2, "0")}.
            </motion.span>
            <motion.h3 className="work-title" variants={fadeUp}>
              {project.title}
            </motion.h3>
          </div>
          <motion.ul className="work-tech" variants={fadeUp}>
            {project.tech.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </motion.ul>
        </div>
      </motion.div>
    </motion.article>
  );
}

export default function Works() {
  return (
    <section className="works">
      <motion.div
        className="works-head"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-12% 0px" }}
        transition={{ duration: 1, ease: EASE_LUXE }}
      >
        <h2 className="works-heading">Selected Works</h2>
        <span className="works-count">04 Projects — 2024 / 2026</span>
      </motion.div>

      <div className="works-stack">
        {PROJECTS.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
