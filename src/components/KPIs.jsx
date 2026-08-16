import { motion } from "framer-motion";
import { EASE_LUXE } from "../easing";

const kpis = [
  {
    value: "98%",
    label: "Client Satisfaction",
    description: "Based on post-project surveys",
  },
  {
    value: "24h",
    label: "Response Time",
    description: "Average turnaround for inquiries",
  },
  {
    value: "15+",
    label: "Industries Served",
    description: "From fashion to technology",
  },
  {
    value: "94%",
    label: "Approval Rate",
    description: "First-round design approvals",
  },
];

export default function KPIs() {
  return (
    <section className="kpis">
      <div className="kpis-inner">
        {/* Section header */}
        <motion.div
          className="kpis-head"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1, ease: EASE_LUXE }}
        >
          <span className="kpis-kicker">By The Numbers</span>
          <span className="kpis-count">04 Metrics</span>
        </motion.div>

        {/* KPI Cards Grid */}
        <div className="kpis-grid">
          {kpis.map((kpi, i) => (
            <motion.div
              key={i}
              className="kpi-card"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{
                duration: 0.9,
                ease: EASE_LUXE,
                delay: i * 0.12,
              }}
              whileHover={{ y: -8, transition: { duration: 0.4, ease: EASE_LUXE } }}
            >
              {/* Glass reflection effect */}
              <div className="kpi-reflection" />

              <div className="kpi-content">
                <motion.div
                  className="kpi-value"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.8,
                    ease: EASE_LUXE,
                    delay: i * 0.12 + 0.2,
                  }}
                >
                  {kpi.value}
                </motion.div>
                <div className="kpi-label">{kpi.label}</div>
                <div className="kpi-description">{kpi.description}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
