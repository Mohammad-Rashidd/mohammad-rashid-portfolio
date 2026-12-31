import { ArrowUpRight } from "lucide-react";

import { navigationLinks } from "../../data/navigation";
import { socialLinks } from "../../data/socialLinks";
import { personalInfo } from "../../data/personal";

function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)]">
      <div className="page-container py-16">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Brand */}
          <div>
            <h2 className="display-heading text-4xl">
              LET'S BUILD
              <br />
              SOMETHING GREAT.
            </h2>

            <p className="body-text mt-4 max-w-xs text-sm leading-7 text-[var(--color-muted)]">
              {personalInfo.shortDescription}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mono-text mb-6 text-sm text-[var(--color-muted)]">
              NAVIGATION
            </h3>

            <div className="flex flex-col items-start gap-4">
              {navigationLinks.map((link) => (
                <a
                  key={link.path}
                  href={link.path}
                  className="text-sm transition-colors hover:text-[var(--color-muted)]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="mono-text mb-6 text-sm text-[var(--color-muted)]">
              FIND ME ONLINE
            </h3>

            <div className="flex flex-col items-start gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 text-sm transition-colors hover:text-[var(--color-muted)]"
                >
                  {social.name}

                  <ArrowUpRight
                    size={14}
                    className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-[var(--color-border)] pt-6 text-xs text-[var(--color-muted)] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {personalInfo.name}. All rights
            reserved.
          </p>

          <p className="mono-text">DESIGNED & BUILT WITH CARE</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
