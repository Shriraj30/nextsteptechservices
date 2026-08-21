import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#internships", label: "Internships" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-void/85 backdrop-blur-md border-b border-line py-3"
          : "bg-transparent border-b border-transparent py-6"
      }`}
    >
      <nav className="container-px flex items-center justify-between">

        {/* Logo */}
        <a
  href="#home"
  className="flex items-center group"
>
  <img
    src="/logo.png"
    alt="NextStep Technology Services"
    className="h-12 w-auto object-contain"
  />
</a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-10">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-[11px] tracking-widest2 uppercase text-mute hover:text-ink transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <a
          href="#contact"
          className="hidden lg:inline-flex items-center gap-2 border border-line2 hover:border-blue-bright px-5 py-2.5 font-mono text-[11px] tracking-widest2 uppercase text-ink transition-colors"
        >
          Start a Project
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          className="lg:hidden text-ink"
        >
          <Menu size={22} strokeWidth={1.5} />
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-void z-[60] flex flex-col"
          >
            {/* Mobile Header */}
            <div className="container-px flex items-center justify-between py-6 border-b border-line">

              <a
                href="#home"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3"
              >
                <img
                  src="/logo.png"
                  alt="NextStep Technology Services"
                  className="h-9 w-9 object-contain"
                />

                <div className="flex flex-col leading-none">
                  <span className="font-display font-semibold text-lg text-ink">
                    NEXTSTEP
                  </span>

                  <span className="font-mono text-[8px] tracking-widest2 text-mute uppercase mt-1">
                    Technology Services
                  </span>
                </div>
              </a>

              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="text-ink"
              >
                <X size={24} strokeWidth={1.5} />
              </button>
            </div>

            {/* Mobile Links */}
            <div className="container-px flex flex-col gap-2 py-10">
              {LINKS.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="font-display text-3xl text-ink py-3 border-b border-line/60"
                >
                  {l.label}
                </motion.a>
              ))}

              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-8 inline-flex justify-center items-center gap-2 border border-blue-bright bg-blue/10 px-5 py-4 font-mono text-xs tracking-widest2 uppercase text-ink"
              >
                Start a Project
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}