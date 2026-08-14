import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import GridBackdrop from "./GridBackdrop";
import DashboardVisual from "./DashboardVisual";

const words = ["BUILD.", "LEARN.", "GROW."];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-40 pb-24 md:pt-48 md:pb-32 overflow-hidden"
    >
      <GridBackdrop />

      <div className="container-px relative grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="eyebrow mb-6"
          >
            NextStep Technology Services
          </motion.p>

          <h1 className="font-display font-semibold text-[15vw] leading-[0.95] sm:text-7xl md:text-8xl tracking-tight text-ink">
            {words.map((w, i) => (
              <motion.span
                key={w}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15 + i * 0.12, ease: "easeOut" }}
                className="block"
              >
                {w}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-8 font-display text-xl md:text-2xl text-blue-bright"
          >
            Technology Solutions. Real Projects. Practical Experience.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-5 text-mute text-base md:text-lg max-w-xl leading-relaxed"
          >
            We build practical technology solutions, develop real-world
            projects, and provide hands-on internship experiences designed to
            help students and early-career professionals take their next
            step.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.85 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-blue hover:bg-blue-bright transition-colors px-6 py-3.5 font-mono text-xs tracking-widest2 uppercase text-void font-medium"
            >
              Start a Project <ArrowRight size={14} />
            </a>
            <a
              href="#internships"
              className="inline-flex items-center gap-2 border border-line2 hover:border-blue-bright transition-colors px-6 py-3.5 font-mono text-xs tracking-widest2 uppercase text-ink"
            >
              Explore Internships
            </a>
          </motion.div>
        </div>

        <DashboardVisual />
      </div>
    </section>
  );
}
