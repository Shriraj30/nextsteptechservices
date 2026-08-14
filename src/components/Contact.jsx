import { useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { ArrowRight, Mail, Phone } from "lucide-react";
import {
  LinkedinIcon,
  InstagramIcon,
  WhatsappIcon,
} from "./SocialIcons";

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

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = (e) => {
  e.preventDefault();

  console.log("Service ID:", import.meta.env.VITE_EMAILJS_SERVICE_ID);
  console.log("Template ID:", import.meta.env.VITE_EMAILJS_TEMPLATE_ID);
  console.log("Public Key:", import.meta.env.VITE_EMAILJS_PUBLIC_KEY);

  setSending(true);

  // rest of your code...
    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        e.currentTarget,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      )
      .then(() => {
        setSubmitted(true);
        setSending(false);
      })
      .catch((error) => {
        console.error("EmailJS Error:", error);
        setSending(false);
        alert("Unable to send inquiry. Please try again.");
      });
  };

  return (
    <section
      id="contact"
      className="relative border-t border-line py-24 md:py-32"
    >
      <div className="container-px">
        <div className="grid lg:grid-cols-2 gap-16">

          {/* LEFT SIDE */}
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
              <br />
              starts here.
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

                <a
                  href="tel:+919765804303"
                  className="flex items-center gap-3 text-mute hover:text-ink transition-colors text-sm"
                >
                  <Phone size={15} strokeWidth={1.5} />
                  +91 9765804303
                </a>

                <a
                  href="mailto:nextsteptechservices@gmail.com"
                  className="flex items-center gap-3 text-mute hover:text-ink transition-colors text-sm"
                >
                  <Mail size={15} strokeWidth={1.5} />
                  nextsteptechservices@gmail.com
                </a>

                <a
                  href="#"
                  className="flex items-center gap-3 text-mute hover:text-ink transition-colors text-sm"
                >
                  <LinkedinIcon size={15} />
                  LinkedIn — @nextstep-technology
                </a>

                <a
                  href="#"
                  className="flex items-center gap-3 text-mute hover:text-ink transition-colors text-sm"
                >
                  <InstagramIcon size={15} />
                  Instagram — @nextstep.tech
                </a>

                <a
                  href="#"
                  className="flex items-center gap-3 text-mute hover:text-ink transition-colors text-sm"
                >
                  <WhatsappIcon size={15} />
                  WhatsApp — Chat with us
                </a>

              </div>
            </motion.div>
          </div>

          {/* RIGHT SIDE / FORM */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: 0.1 }}
            className="border border-line p-6 sm:p-10 bg-panel/40"
          >

            {submitted ? (

              <div className="h-full flex flex-col items-center justify-center text-center py-16">

                <p className="font-display text-2xl text-ink mb-3">
                  Inquiry received.
                </p>

                <p className="text-mute text-sm max-w-xs">
                  Thanks for reaching out — we'll get back to you shortly.
                </p>

              </div>

            ) : (

              <form
                onSubmit={handleSubmit}
                className="space-y-6"
              >

                {/* NAME + EMAIL */}
                <div className="grid sm:grid-cols-2 gap-6">

                  <Field
                    label="Name"
                    name="name"
                    required
                  />

                  <Field
                    label="Email"
                    name="email"
                    type="email"
                    required
                  />

                </div>

                {/* PHONE */}
                <Field
                  label="Phone"
                  name="phone"
                  type="tel"
                />

                {/* SERVICE */}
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

                    <option
                      value=""
                      disabled
                    >
                      Select an option
                    </option>

                    {services.map((service) => (
                      <option
                        key={service}
                        value={service}
                      >
                        {service}
                      </option>
                    ))}

                  </select>

                </div>

                {/* MESSAGE */}
                <div>

                  <label className="font-mono text-[10px] tracking-widest2 uppercase text-mute2 block mb-2">
                    Message
                  </label>

                  <textarea
                    name="message"
                    rows={4}
                    required
                    placeholder=""
                    className="w-full bg-transparent border-b border-line2 focus:border-blue-bright text-ink text-sm py-2.5 outline-none transition-colors resize-none"
                  />

                </div>

                {/* SUBMIT BUTTON */}
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full inline-flex items-center justify-center gap-2 bg-blue hover:bg-blue-bright transition-colors px-6 py-4 font-mono text-xs tracking-widest2 uppercase text-void font-medium disabled:opacity-60 disabled:cursor-not-allowed"
                >

                  {sending
                    ? "Sending..."
                    : "Send Inquiry"
                  }

                  {!sending && (
                    <ArrowRight size={14} />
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

function Field({
  label,
  name,
  type = "text",
  required,
}) {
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