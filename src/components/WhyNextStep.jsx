import { motion } from "framer-motion";

const points = [
  {
    title: "Practical Approach",
    body: "Focus on implementation rather than just theory.",
  },
  {
    title: "Structured Development",
    body: "Clear workflow from requirements to delivery.",
  },
  {
    title: "Modern Technology",
    body: "Use relevant technologies and tools for each project.",
  },
  {
    title: "Professional Presentation",
    body: "Clean documentation, dashboards, interfaces, and project presentation.",
  },
  {
    title: "Career-Oriented",
    body: "Projects are designed to help build practical skills and a stronger portfolio.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export default function WhyNextStep() {
  return (
    <section className="relative border-t border-line py-24 md:py-32">
      <div className="container-px grid lg:grid-cols-[0.9fr_1.1fr] gap-14">
        <div>
          <motion.p
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            className="eyebrow mb-5"
          >
            Why NextStep?
          </motion.p>
          <motion.h2
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            className="section-heading text-3xl sm:text-4xl md:text-5xl text-ink"
          >
            A studio built for how technology actually gets shipped.
          </motion.h2>
        </div>

        <div className="divide-y divide-line border-t border-line">
          {points.map((p, i) => (
            <motion.div
              key={p.title}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              variants={fadeUp}
              transition={{ delay: i * 0.06 }}
              className="grid sm:grid-cols-[1fr_1.6fr] gap-3 sm:gap-8 py-6"
            >
              <h3 className="font-display text-lg text-ink">{p.title}</h3>
              <p className="text-mute text-sm leading-relaxed">{p.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
