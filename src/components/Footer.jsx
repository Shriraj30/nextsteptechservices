import { LinkedinIcon, InstagramIcon, GithubIcon, WhatsappIcon } from "./SocialIcons";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#internships", label: "Internships" },
  { href: "#contact", label: "Contact" },
];

const socials = [
  { icon: LinkedinIcon, label: "LinkedIn" },
  { icon: InstagramIcon, label: "Instagram" },
  { icon: GithubIcon, label: "GitHub" },
  { icon: WhatsappIcon, label: "WhatsApp" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-line py-16">
      <div className="container-px">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-12">
          <div>
            <p className="font-display font-semibold text-xl text-ink">NEXTSTEP</p>
            <p className="font-mono text-[10px] tracking-widest2 uppercase text-mute mt-1">
              Technology Services
            </p>
            <p className="text-mute text-sm mt-4 max-w-xs">
              Your Next Step Starts Here.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <p className="font-mono text-[10px] tracking-widest2 uppercase text-mute2 mb-1">
              Navigate
            </p>
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-mute hover:text-ink transition-colors text-sm"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <p className="font-mono text-[10px] tracking-widest2 uppercase text-mute2 mb-1">
              Connect
            </p>
            <div className="flex items-center gap-4">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="text-mute hover:text-blue-bright transition-colors"
                >
                  <s.icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[11px] text-mute2">
            © 2026 NextStep Technology Services. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
