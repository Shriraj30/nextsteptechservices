import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ImageOff } from "lucide-react";
import { projects, filters } from "../data/projects";

export default function Projects({ onRequestDemo }) {
  const [active, setActive] = useState("all");
  const visible =
    active === "all" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="relative border-t border-line py-24 md:py-32">
      <div className="container-px">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
          <div>
            <p className="eyebrow mb-5">Selected Projects</p>
            <h2 className="section-heading text-3xl sm:text-4xl md:text-5xl text-ink">
              A look at what we build.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f.key}
                onClick={() => setActive(f.key)}
                className={`font-mono text-[11px] tracking-widest2 uppercase px-4 py-2 border transition-colors ${
                  active === f.key
                    ? "border-blue-bright text-ink bg-blue/10"
                    : "border-line2 text-mute hover:text-ink hover:border-mute"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {visible.map((p) => (
              <motion.article
                key={p.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4 }}
                className="group border border-line hover:border-line2 bg-panel/40 flex flex-col"
              >
                <div className="relative aspect-[16/10] border-b border-line overflow-hidden bg-panel2 flex items-center justify-center">
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-2 text-mute2">
                      <ImageOff size={20} strokeWidth={1.25} />
                      <span className="font-mono text-[10px] tracking-widest2 uppercase">
                        Screenshot Pending
                      </span>
                    </div>
                  )}
                  <span className="absolute top-3 left-3 font-mono text-[9px] tracking-widest2 uppercase bg-void/80 border border-line2 px-2.5 py-1 text-blue-bright">
                    {p.categoryLabel}
                  </span>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-display text-lg text-ink mb-2">
                    {p.title}
                  </h3>
                  <p className="text-mute text-sm leading-relaxed mb-5 flex-1">
                    {p.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="font-mono text-[10px] text-mute2 border border-line px-2 py-1"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <a
                    href="#contact"
                    onClick={() => onRequestDemo?.(p.title)}
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-widest2 uppercase text-ink hover:text-blue-bright transition-colors"
                  >
                    Request Demo <ArrowUpRight size={13} />
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
