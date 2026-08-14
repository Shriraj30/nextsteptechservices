import { motion } from "framer-motion";

const principles = [
  {
    n: "01",
    title: "Practical",
    body: "Work around real project requirements and practical implementation.",
  },
  {
    n: "02",
    title: "Professional",
    body: "Follow structured development, documentation, and delivery practices.",
  },
  {
    n: "03",
    title: "Growth-Focused",
    body: "Build skills, projects, and experience that contribute to your next career step.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function About() {
  return (
    <section id="about" className="relative border-t border-line py-24 md:py-32">
      <div className="container-px">
        <motion.p
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="eyebrow mb-5"
        >
          About NextStep
        </motion.p>

        <motion.h2
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="section-heading text-3xl sm:text-4xl md:text-5xl text-ink max-w-3xl"
        >
          More than projects. A step forward.
        </motion.h2>

        <div className="mt-10 grid lg:grid-cols-2 gap-10 max-w-5xl">
          <motion.p
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            className="text-mute text-base md:text-lg leading-relaxed"
          >
            NextStep Technology Services is focused on helping students,
            freshers, and aspiring technology professionals turn ideas into
            practical projects and meaningful experience.
          </motion.p>
          <motion.p
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            transition={{ delay: 0.1 }}
            className="text-mute text-base md:text-lg leading-relaxed"
          >
            From software development and data analytics to AI, Power BI, and
            database solutions, we provide practical project support and
            structured internship experiences designed around real-world
            technology workflows.
          </motion.p>
        </div>

        <div className="mt-20 grid sm:grid-cols-3 border-t border-line">
          {principles.map((p, i) => (
            <motion.div
              key={p.n}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeUp}
              transition={{ delay: i * 0.1 }}
              className={`py-8 pr-8 ${
                i !== 0 ? "sm:border-l sm:border-line sm:pl-8" : ""
              } border-b sm:border-b-0 border-line`}
            >
              <p className="font-mono text-blue-bright text-sm mb-4">{p.n}</p>
              <h3 className="font-display text-xl text-ink mb-2">{p.title}</h3>
              <p className="text-mute text-sm leading-relaxed">{p.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
