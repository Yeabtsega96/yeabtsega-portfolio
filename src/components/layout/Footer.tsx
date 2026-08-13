import Link from "next/link";
import { Send, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

const footerLinks = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Projects",
    href: "/projects",
  },
  {
    label: "Services",
    href: "/#services",
  },
  {
    label: "Contact",
    href: "/contact",
  },
] as const;

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/Yeabtsega96",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/yeabtsega-matewos-b286553b7",
    icon: FaLinkedin,
  },
  {
    label: "Telegram",
    href: "https://t.me/YeabtsegaM",
    icon: Send,
  },
] as const;

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-(--accent3) text-text">
      <div className="mx-auto w-full px-6 py-12 lg:px-16">
        {/* Main Footer */}
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          {/* Brand */}
          <div className="max-w-sm">
            <Link
              href="/"
              aria-label="Yeabtsega Matewos - Home"
              className="flex w-fit items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <span
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-primary font-bold text-background"
              >
                Y
              </span>

              <span className="font-bold text-heading">
                Yeabtsega Matewos
              </span>
            </Link>

            <p className="mt-4 text-sm leading-6 text-(--muted)">
              Web developer building modern, responsive websites and web
              applications for businesses and individuals.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="
                      flex h-10 w-10 items-center justify-center
                      rounded-full border border-border
                      text-text
                      transition-colors
                      hover:border-secondary
                      hover:bg-secondary
                      hover:text-background
                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-primary
                      focus-visible:ring-offset-2
                    "
                  >
                    <Icon size={17} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h2 className="text-sm font-semibold text-heading">
              Navigation
            </h2>

            <nav
              aria-label="Footer navigation"
              className="mt-4 flex flex-col gap-3"
            >
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="
                    flex w-fit items-center gap-1
                    rounded-sm text-sm text-(--muted)
                    transition-colors
                    hover:text-text
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-primary
                    focus-visible:ring-offset-2
                  "
                >
                  {link.label}
                  <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
              ))}
            </nav>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-sm text-(--muted) sm:flex-row sm:items-center sm:justify-between">
          <p className="font-light text-heading">
            © {currentYear} Yeabtsega Matewos. All rights reserved.
          </p>

          <p>Built with Next.js &amp; TypeScript.</p>
        </div>
      </div>
    </footer>
  );
}
