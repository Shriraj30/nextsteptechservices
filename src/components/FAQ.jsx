import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
  {
    q: "What type of projects do you provide?",
    a: "We work on academic and final year projects, data analytics, Power BI dashboards, web applications, AI/ML solutions, and Python/SQL-based systems, developed around your specific requirement.",
  },
  {
    q: "Which technologies do you work with?",
    a: "Our work spans Python, SQL, Power BI, React and modern web frameworks, and practical AI/ML tooling, chosen based on what best fits each project.",
  },
  {
    q: "Do you provide internship programs?",
    a: "Yes. Our internship programs cover Data Analytics, Power BI, Python, SQL & Database, Web Development, and AI/Machine Learning, structured around real project workflows.",
  },
  {
    q: "Is a certificate provided after the internship?",
    a: "A certificate is provided upon successful completion of the internship program.",
  },
  {
    q: "Can I discuss a custom project requirement?",
    a: "Yes. Share your requirement through the contact form below and we'll get back to you to discuss scope, timeline, and approach.",
  },
  {
    q: "How can I start a project with NextStep?",
    a: "Fill out the inquiry form in the contact section with your requirement, and we'll follow up to discuss the next steps.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="relative border-t border-line py-24 md:py-32">
      <div className="container-px max-w-3xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="eyebrow mb-5"
        >
          FAQ
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="section-heading text-3xl sm:text-4xl md:text-5xl text-ink mb-14"
        >
          Common questions.
        </motion.h2>

        <div className="border-t border-line">
          {faqs.map((f, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={f.q} className="border-b border-line">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-6 py-6 text-left group"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-base md:text-lg text-ink group-hover:text-blue-bright transition-colors">
                    {f.q}
                  </span>
                  <Plus
                    size={18}
                    strokeWidth={1.5}
                    className={`shrink-0 text-mute transition-transform duration-300 ${
                      isOpen ? "rotate-45 text-blue-bright" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="text-mute text-sm leading-relaxed pb-6 max-w-xl">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
