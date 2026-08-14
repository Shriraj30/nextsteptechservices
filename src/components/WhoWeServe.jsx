import { motion } from "framer-motion";

const audience = [
  "BCA",
  "MCA",
  "B.Tech",
  "BE",
  "B.Sc",
  "M.Sc",
  "Diploma",
  "Freshers",
  "Early-Career Professionals",
];

export default function WhoWeServe() {
  return (
    <section className="relative border-t border-line py-20 md:py-28">
      <div className="container-px">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="eyebrow mb-5 text-center"
        >
          Built For
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="section-heading text-2xl sm:text-3xl md:text-4xl text-ink text-center max-w-2xl mx-auto"
        >
          Built for the next generation of tech professionals.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ delay: 0.1 }}
          className="mt-12 flex flex-wrap justify-center gap-3"
        >
          {audience.map((a) => (
            <span
              key={a}
              className="font-mono text-xs tracking-wide uppercase border border-line2 px-4 py-2.5 text-mute"
            >
              {a}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
