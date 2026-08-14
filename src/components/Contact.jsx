import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { ArrowRight, Mail, Phone, Loader2, X } from "lucide-react";
import { LinkedinIcon, InstagramIcon, WhatsappIcon } from "./SocialIcons";

const services = [
  "Academic Project",
  "Data Analytics",
  "Power BI",
  "Python / SQL",
  "Web Development",
  "AI / ML",
  "Internship",
  "Other",
];

export default function Contact({ prefillProject }) {
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [message, setMessage] = useState("");

  // When a visitor clicks "Request Demo" on a project card, pre-fill the
  // message field with that project's name so they don't have to retype it.
  useEffect(() => {
    if (prefillProject) {
      setMessage(
        `Hi, I'd like to request a demo of the "${prefillProject}" project. `
      );
    }
  }, [prefillProject]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY }
      )
      .then(() => {
        setStatus("sent");
        formRef.current?.reset();
        setMessage("");
      })
      .catch((err) => {
        console.error("EmailJS error:", err);
        setStatus("error");
      });
  };

  return (
    <section id="contact" className="relative border-t border-line py-24 md:py-32">
      <div className="container-px">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              className="eyebrow mb-6"
            >
              Start a Project
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              className="font-display font-semibold text-4xl sm:text-5xl md:text-6xl text-ink leading-[1.05]"
            >
              Your next step
              <br /> starts here.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: 0.1 }}
              className="mt-6 text-mute text-base md:text-lg max-w-md leading-relaxed"
            >
              Have a project idea, internship requirement, or technology
              solution in mind? Let's talk.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: 0.2 }}
              className="mt-14 border-t border-line pt-8"
            >
              <p className="font-display text-ink mb-1">
                NextStep Technology Services
              </p>
              <p className="font-mono text-xs text-mute2 mb-6">
                Kothrud, Pune, Maharashtra
              </p>

              <div className="space-y-3">
                <a href="tel:+919765804303" className="flex items-center gap-3 text-mute hover:text-ink transition-colors text-sm">
                  <Phone size={15} strokeWidth={1.5} /> +91 9765804303
                </a>
                <a href="mailto:nextsteptech@gmail.com" className="flex items-center gap-3 text-mute hover:text-ink transition-colors text-sm">
                  <Mail size={15} strokeWidth={1.5} /> nextsteptech@gmail.com
                </a>
                <a href="#" className="flex items-center gap-3 text-mute hover:text-ink transition-colors text-sm">
                  <LinkedinIcon size={15} /> LinkedIn — @nextstep-technology
                </a>
                <a href="#" className="flex items-center gap-3 text-mute hover:text-ink transition-colors text-sm">
                  <InstagramIcon size={15} /> Instagram — @nextstep.tech
                </a>
                <a href="#" className="flex items-center gap-3 text-mute hover:text-ink transition-colors text-sm">
                  <WhatsappIcon size={15} /> WhatsApp — Chat with us
                </a>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: 0.1 }}
            className="border border-line p-6 sm:p-10 bg-panel/40"
          >
            {status === "sent" ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-16">
                <p className="font-display text-2xl text-ink mb-3">
                  Inquiry received.
                </p>
                <p className="text-mute text-sm max-w-xs">
                  Thanks for reaching out — we'll get back to you shortly.
                </p>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                {prefillProject && (
                  <div className="flex items-center justify-between gap-3 border border-blue-bright/40 bg-blue/10 px-4 py-3">
                    <span className="font-mono text-[11px] text-blue-bright">
                      Requesting a demo of "{prefillProject}"
                    </span>
                    <button
                      type="button"
                      onClick={() => setMessage("")}
                      aria-label="Clear project reference"
                      className="text-mute hover:text-ink transition-colors"
                    >
                      <X size={14} />
                    </button>
                  </div>
                )}
                <div className="grid sm:grid-cols-2 gap-6">
                  <Field label="Name" name="name" required />
                  <Field label="Email" name="email" type="email" required />
                </div>
                <Field label="Phone" name="phone" type="tel" />
                <div>
                  <label className="font-mono text-[10px] tracking-widest2 uppercase text-mute2 block mb-2">
                    Service / Requirement
                  </label>
                  <select
                    name="service"
                    required
                    defaultValue=""
                    className="w-full bg-transparent border-b border-line2 focus:border-blue-bright text-ink text-sm py-2.5 outline-none transition-colors [&>option]:bg-panel"
                  >
                    <option value="" disabled>
                      Select an option
                    </option>
                    {services.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-mono text-[10px] tracking-widest2 uppercase text-mute2 block mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-transparent border-b border-line2 focus:border-blue-bright text-ink text-sm py-2.5 outline-none transition-colors resize-none"
                  />
                </div>

                {status === "error" && (
                  <p className="text-red-400 text-xs font-mono">
                    Something went wrong sending your message. Please try
                    again, or email us directly.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full inline-flex items-center justify-center gap-2 bg-blue hover:bg-blue-bright disabled:opacity-60 disabled:cursor-not-allowed transition-colors px-6 py-4 font-mono text-xs tracking-widest2 uppercase text-void font-medium"
                >
                  {status === "sending" ? (
                    <>
                      Sending <Loader2 size={14} className="animate-spin" />
                    </>
                  ) : (
                    <>
                      Send Inquiry <ArrowRight size={14} />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", required }) {
  return (
    <div>
      <label className="font-mono text-[10px] tracking-widest2 uppercase text-mute2 block mb-2">
        {label}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full bg-transparent border-b border-line2 focus:border-blue-bright text-ink text-sm py-2.5 outline-none transition-colors"
      />
    </div>
  );
}
