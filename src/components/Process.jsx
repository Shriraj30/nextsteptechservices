import { motion } from "framer-motion";

const steps = [
  {
    n: "01",
    title: "Discover",
    body: "Understand the requirement, objective, and expected outcome.",
  },
  {
    n: "02",
    title: "Plan",
    body: "Define the technology, workflow, scope, and project structure.",
  },
  {
    n: "03",
    title: "Build",
    body: "Develop the solution using appropriate technologies and best practices.",
  },
  {
    n: "04",
    title: "Review",
    body: "Test, refine, document, and improve the project.",
  },
  {
    n: "05",
    title: "Deliver",
    body: "Provide the final project, documentation, and required deliverables.",
  },
];

export default function Process() {
  return (
    <section id="process" className="relative border-t border-line py-24 md:py-32">
      <div className="container-px">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="eyebrow mb-5"
        >
          How We Work
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="section-heading text-3xl sm:text-4xl md:text-5xl text-ink mb-16"
        >
          From idea to outcome.
        </motion.h2>

        {/* desktop horizontal */}
        <div className="hidden lg:block relative">
          <div className="absolute top-[13px] left-0 right-0 h-px bg-line" />
          <div className="grid grid-cols-5 gap-6">
            {steps.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="relative pt-10"
              >
                <span className="absolute top-0 left-0 w-[26px] h-[26px] rounded-full border border-blue-bright bg-void flex items-center justify-center">
                  <span className="w-1.5 h-1.5 bg-blue-bright rounded-full" />
                </span>
                <p className="font-mono text-mute2 text-xs mb-2">{s.n}</p>
                <h3 className="font-display text-lg text-ink mb-2">{s.title}</h3>
                <p className="text-mute text-sm leading-relaxed">{s.body}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* mobile vertical */}
        <div className="lg:hidden relative pl-8">
          <div className="absolute top-1 bottom-1 left-[3px] w-px bg-line" />
          <div className="space-y-10">
            {steps.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.08 }}
                className="relative"
              >
                <span className="absolute -left-[35px] top-1 w-[7px] h-[7px] bg-blue-bright rounded-full" />
                <p className="font-mono text-mute2 text-xs mb-2">{s.n}</p>
                <h3 className="font-display text-lg text-ink mb-2">{s.title}</h3>
                <p className="text-mute text-sm leading-relaxed">{s.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
