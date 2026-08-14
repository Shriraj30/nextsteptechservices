import { motion } from "framer-motion";
import {
  Layers,
  BarChart3,
  LayoutDashboard,
  Terminal,
  Globe,
  Cpu,
  Database,
  FileText,
} from "lucide-react";

const services = [
  {
    icon: Layers,
    title: "Academic & Final Year Projects",
    body: "End-to-end project development and technical guidance.",
  },
  {
    icon: BarChart3,
    title: "Data Analytics & Business Intelligence",
    body: "Data cleaning, analysis, reporting, dashboards, and insights.",
  },
  {
    icon: LayoutDashboard,
    title: "Power BI Dashboards",
    body: "Interactive dashboards designed for clear business reporting and visualization.",
  },
  {
    icon: Terminal,
    title: "Python & SQL Solutions",
    body: "Data processing, automation, database solutions, and analytical workflows.",
  },
  {
    icon: Globe,
    title: "Web Development",
    body: "Modern responsive websites and web applications.",
  },
  {
    icon: Cpu,
    title: "AI / Machine Learning",
    body: "Practical AI and machine learning project development.",
  },
  {
    icon: Database,
    title: "Database Solutions",
    body: "Database design, SQL queries, data management, and optimization.",
  },
  {
    icon: FileText,
    title: "Project Documentation",
    body: "Project reports, technical documentation, presentations, and supporting material.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export default function Services() {
  return (
    <section id="services" className="relative border-t border-line py-24 md:py-32">
      <div className="container-px">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <motion.p
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeUp}
              className="eyebrow mb-5"
            >
              What We Do
            </motion.p>
            <motion.h2
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeUp}
              className="section-heading text-3xl sm:text-4xl md:text-5xl text-ink"
            >
              Technology services built
              <br className="hidden sm:block" /> around practical outcomes.
            </motion.h2>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-line">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              variants={fadeUp}
              transition={{ delay: (i % 4) * 0.08 }}
              className="group border-r border-b border-line p-7 hover:bg-panel/60 transition-colors"
            >
              <s.icon
                size={22}
                strokeWidth={1.25}
                className="text-mute group-hover:text-blue-bright transition-colors mb-8"
              />
              <h3 className="font-display text-base text-ink mb-2 leading-snug">
                {s.title}
              </h3>
              <p className="text-mute text-sm leading-relaxed">{s.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
