import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

const domains = [
  "Data Analytics",
  "Power BI",
  "Python",
  "SQL & Database",
  "Web Development",
  "AI / Machine Learning",
];

const gains = [
  "Practical project experience",
  "Technical exposure",
  "Project documentation experience",
  "Portfolio-ready work",
  "Professional guidance",
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Internships() {
  return (
    <section
      id="internships"
      className="relative border-t border-line py-24 md:py-32 bg-panel/30"
    >
      <div className="container-px">
        <motion.p
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="eyebrow mb-5"
        >
          NextStep Internship Program
        </motion.p>
        <motion.h2
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="section-heading text-3xl sm:text-4xl md:text-5xl text-ink max-w-2xl"
        >
          Gain practical experience. Build real projects. Strengthen your
          portfolio.
        </motion.h2>
        <motion.p
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          transition={{ delay: 0.1 }}
          className="mt-6 text-mute text-base md:text-lg max-w-2xl leading-relaxed"
        >
          Our internship programs are designed around practical technology
          projects, allowing participants to work through development,
          analysis, documentation, and project delivery workflows.
        </motion.p>

        <div className="mt-16 grid lg:grid-cols-2 gap-12">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
          >
            <p className="font-mono text-[11px] tracking-widest2 uppercase text-mute mb-5">
              Program Domains
            </p>
            <div className="grid grid-cols-2 gap-px bg-line border border-line">
              {domains.map((d) => (
                <div key={d} className="bg-void px-5 py-4">
                  <span className="text-ink text-sm font-medium">{d}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            transition={{ delay: 0.1 }}
          >
            <p className="font-mono text-[11px] tracking-widest2 uppercase text-mute mb-5">
              What You Gain
            </p>
            <ul className="border border-line divide-y divide-line">
              {gains.map((g) => (
                <li key={g} className="flex items-center gap-3 px-5 py-4">
                  <Check size={15} strokeWidth={1.5} className="text-blue-bright shrink-0" />
                  <span className="text-mute text-sm">{g}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="mt-14 border-t border-line pt-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6"
        >
          <p className="text-mute text-sm max-w-lg leading-relaxed">
            Certificate provided upon successful completion of the internship
            program.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 shrink-0 bg-blue hover:bg-blue-bright transition-colors px-6 py-3.5 font-mono text-xs tracking-widest2 uppercase text-void font-medium"
          >
            Apply for Internship <ArrowRight size={14} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
