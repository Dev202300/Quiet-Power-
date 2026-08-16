import { motion } from "framer-motion";
import { EASE_LUXE } from "../easing";

const plans = [
  {
    name: "Essential",
    tagline: "Foundation",
    price: "2,400",
    description: "Perfect for brands finding their voice",
    features: [
      "Brand identity design",
      "Logo & visual system",
      "Brand guidelines",
      "2 revision rounds",
    ],
    accent: false,
  },
  {
    name: "Signature",
    tagline: "Most Popular",
    price: "4,800",
    description: "Complete creative direction for established brands",
    features: [
      "Full brand ecosystem",
      "Digital & print design",
      "Art direction",
      "Photography direction",
      "Unlimited revisions",
      "Priority support",
    ],
    accent: true,
  },
  {
    name: "Bespoke",
    tagline: "Enterprise",
    price: "9,600",
    description: "Tailored solutions for visionary projects",
    features: [
      "End-to-end creative",
      "Campaign development",
      "Motion design",
      "Web design & build",
      "Ongoing retainer",
      "Dedicated team",
    ],
    accent: false,
  },
];

export default function Pricing() {
  return (
    <section className="pricing">
      <div className="pricing-inner">
        {/* Section header */}
        <motion.div
          className="pricing-head"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1, ease: EASE_LUXE }}
        >
          <div>
            <p className="pricing-kicker">Investment</p>
            <h2 className="pricing-title">Transparent Pricing</h2>
          </div>
          <p className="pricing-subtitle">
            Choose the perfect plan for your brand's journey
          </p>
        </motion.div>

        {/* Pricing Cards Grid */}
        <div className="pricing-grid">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              className={`pricing-card ${plan.accent ? "pricing-card--accent" : ""}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{
                duration: 0.9,
                ease: EASE_LUXE,
                delay: i * 0.15,
              }}
              whileHover={{ y: -10, transition: { duration: 0.4, ease: EASE_LUXE } }}
            >
              {/* Tagline badge */}
              <div className="pricing-tagline">
                {plan.accent && <span className="pricing-badge">Recommended</span>}
                {plan.tagline}
              </div>

              {/* Plan name */}
              <h3 className="pricing-plan-name">{plan.name}</h3>

              {/* Price */}
              <div className="pricing-price-block">
                <span className="pricing-currency">$</span>
                <span className="pricing-amount">{plan.price}</span>
              </div>

              {/* Description */}
              <p className="pricing-description">{plan.description}</p>

              {/* Divider */}
              <div className="pricing-divider" />

              {/* Features */}
              <ul className="pricing-features">
                {plan.features.map((feature, j) => (
                  <motion.li
                    key={j}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      ease: EASE_LUXE,
                      delay: i * 0.15 + j * 0.08 + 0.3,
                    }}
                  >
                    <span className="pricing-check">✓</span>
                    {feature}
                  </motion.li>
                ))}
              </ul>

              {/* CTA Button */}
              <motion.button
                type="button"
                className={`pricing-cta ${plan.accent ? "pricing-cta--accent" : ""}`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Get Started
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
