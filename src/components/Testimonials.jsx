import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EASE_LUXE } from "../easing";

const testimonials = [
  {
    quote: "Quiet Power transformed our brand with a precision that feels almost surgical — yet the result is warm, inviting, and unmistakably ours.",
    author: "Sarah Chen",
    role: "Creative Director",
    company: "Lumière Studios",
    avatar: "SC",
    photo: "/testimonials/testimonial-sarah.png",
  },
  {
    quote: "Working with them felt like a masterclass in restraint. Every decision was intentional, every element essential. The outcome exceeded our vision.",
    author: "Marcus Webb",
    role: "Brand Manager",
    company: "Atelier Nord",
    avatar: "MW",
    photo: "/testimonials/testimonial-marcus.png",
  },
  {
    quote: "They don't just design — they distill. Our identity is now clearer, stronger, and more resonant than we ever imagined possible.",
    author: "Elena Vasquez",
    role: "Founder & CEO",
    company: "Maison Éclat",
    avatar: "EV",
    photo: "/testimonials/testimonial-elena.png",
  },
  {
    quote: "The attention to detail is extraordinary. Every pixel, every word, every interaction — crafted with care that speaks volumes.",
    author: "James Thornton",
    role: "Marketing Director",
    company: "Thompson & Co",
    avatar: "JT",
    photo: "/testimonials/testimonial-james.png",
  },
];

function TestimonialAvatar({ photo, initials, author }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setLoaded(false);
    setFailed(false);
  }, [photo]);

  const showPhoto = loaded && !failed;

  return (
    <div
      className="testimonial-avatar"
      data-has-photo={showPhoto ? "true" : "false"}
    >
      {!showPhoto && (
        <span className="testimonial-avatar-fallback" aria-hidden="true">
          {initials}
        </span>
      )}
      {!failed && (
        <img
          className={`testimonial-avatar-img${showPhoto ? " is-loaded" : ""}`}
          src={photo}
          alt={author}
          width={56}
          height={56}
          loading="eager"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
      setProgress(0);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 0;
        return prev + 1.67;
      });
    }, 100);

    return () => clearInterval(progressInterval);
  }, [currentIndex]);

  const current = testimonials[currentIndex];

  return (
    <section className="testimonials">
      <div className="testimonials-inner">
        <motion.div
          className="testimonials-head"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1, ease: EASE_LUXE }}
        >
          <span className="testimonials-kicker">Client Voices</span>
          <span className="testimonials-count">
            {String(currentIndex + 1).padStart(2, "0")} /{" "}
            {String(testimonials.length).padStart(2, "0")}
          </span>
        </motion.div>

        <div className="testimonials-slider">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              className="testimonial-card"
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{
                duration: 0.8,
                ease: EASE_LUXE,
              }}
            >
              <div className="testimonial-mark" aria-hidden="true">
                “
              </div>

              <blockquote className="testimonial-quote">
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.7,
                    ease: EASE_LUXE,
                    delay: 0.2,
                  }}
                >
                  {current.quote}
                </motion.p>
              </blockquote>

              <div className="testimonial-author">
                <TestimonialAvatar
                  photo={current.photo}
                  initials={current.avatar}
                  author={current.author}
                />
                <div className="testimonial-info">
                  <div className="testimonial-name">{current.author}</div>
                  <div className="testimonial-role">
                    {current.role}, {current.company}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="testimonials-pagination">
          {testimonials.map((_, i) => (
            <button
              key={i}
              className={`testimonial-dot ${i === currentIndex ? "testimonial-dot--active" : ""}`}
              onClick={() => {
                setCurrentIndex(i);
                setProgress(0);
              }}
              aria-label={`Go to testimonial ${i + 1} of ${testimonials.length}`}
            >
              {i === currentIndex && (
                <motion.div
                  className="testimonial-progress"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.1, ease: "linear" }}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
