import ContactSection from "@/components/sections/ContactSection";
import {
  FaLinkedin,
  FaGithub,
  FaTelegram,
} from "react-icons/fa6";

import { services } from "@/data/services";

const processes = [
  {
    id: 1,
    label: "Tell me about your project",
    description:
      "Share your idea, goals, and what you're looking to build.",
  },
  {
    id: 2,
    label: "We discuss the details",
    description:
      "I'll review your requirements and get back to you to discuss the project.",
  },
  {
    id: 3,
    label: "We plan and build",
    description:
      "Once we're aligned, we'll define the scope, timeline, and next steps.",
  },
];

export default function ContactPage() {
  return (
    <main className="mx-auto flex w-full flex-col gap-16 px-6 pt-16 lg:px-16">
      {/* Hero */}
      <section
        aria-labelledby="contact-heading"
        className="flex flex-col gap-8 pt-12 md:pt-20"
      >
        <h1
          id="contact-heading"
          className="
            text-4xl
            font-bold
            leading-tight
            text-heading
            md:text-5xl
            lg:text-6xl
          "
        >
          Let&apos;s build your
          <br />
          next project together.
        </h1>

        <p className="max-w-3xl text-xl leading-8 text-text md:text-2xl">
          I&apos;m currently accepting new projects. Whether you need a business
          website, landing page, e-commerce store, or custom web application,
          tell me what you&apos;re building and let&apos;s discuss it.
        </p>

        <p className="text-sm font-medium text-primary">
          Based in Ethiopia 🇪🇹 · Working with clients worldwide 🌍
        </p>
      </section>

      {/* Services */}
      <section
        aria-labelledby="services-heading"
        className="flex flex-col items-center gap-8 py-8 md:gap-12"
      >
        <h2
          id="services-heading"
          className="
            text-center
            text-2xl
            font-bold
            text-heading
            md:text-3xl
            lg:text-4xl
          "
        >
          What can I help you build?
        </h2>

        <ul className="grid w-full gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <li
              key={service.title}
              className="
                flex
                flex-col
                items-center
                gap-3
                rounded-xl
                bg-background
                px-6
                py-6
                text-center
                shadow-lg
              "
            >
              <span
                aria-hidden="true"
                className="
                  rounded-lg
                  bg-surface
                  p-3
                  text-primary
                "
              >
                <service.icon size={24} />
              </span>

              <h3 className="text-lg font-semibold text-heading">
                {service.title}
              </h3>

              <p className="text-sm leading-6 text-text">
                {service.shortDescription}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Contact Form */}
      <ContactSection />

      {/* Process */}
      <section
        aria-labelledby="process-heading"
        className="flex flex-col items-center gap-8 md:gap-12"
      >
        <h2
          id="process-heading"
          className="
            text-center
            text-2xl
            font-bold
            text-heading
            md:text-3xl
            lg:text-4xl
          "
        >
          What happens next?
        </h2>

        <ol className="grid w-full gap-6 sm:grid-cols-2 md:grid-cols-3">
          {processes.map((process) => (
            <li
              key={process.id}
              className="
                flex
                flex-col
                items-center
                justify-center
                gap-4
                rounded-xl
                bg-background
                p-6
                text-center
                shadow-lg
              "
            >
              <span
                aria-hidden="true"
                className="
                  text-3xl
                  font-bold
                  text-(--muted)
                  md:text-4xl
                "
              >
                {String(process.id).padStart(2, "0")}
              </span>

              <h3 className="text-xl font-semibold text-heading">
                {process.label}
              </h3>

              <p className="text-md leading-6 text-text">
                {process.description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Direct Contact */}
      <section
        aria-labelledby="direct-contact-heading"
        className="
          mb-8
          flex
          flex-col
          gap-8
          rounded-xl
          border
          border-border
          bg-border
          p-6
          shadow-md
        "
      >
        <h2
          id="direct-contact-heading"
          className="text-xl font-semibold text-heading"
        >
          Prefer a direct conversation?
        </h2>

        <address className="not-italic">
          <div className="flex flex-col gap-6">
            {/* Email */}
            <div className="flex flex-col gap-2">
              <p className="text-sm font-semibold text-(--muted)">
                Email
              </p>

              <a
                href="mailto:yeabtsegamatewos@gmail.com"
                className="
                  w-fit
                  text-lg
                  text-text
                  transition-colors
                  hover:text-secondary
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-primary
                "
              >
                yeabtsegamatewos@gmail.com
              </a>
            </div>

            {/* Phone */}
            <div className="flex flex-col gap-2">
              <p className="text-sm font-semibold text-(--muted)">
                Phone
              </p>

              <a
                href="tel:+251916921711"
                className="
                  w-fit
                  text-lg
                  text-text
                  transition-colors
                  hover:text-secondary
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-primary
                "
              >
                +251916921711
              </a>
            </div>
          </div>
        </address>

        {/* Social Links */}
        <div className="flex flex-col gap-3">
          <p className="text-sm font-semibold text-(--muted)">
            Connect with me
          </p>

          <nav
            aria-label="Social media links"
            className="flex flex-wrap gap-4"
          >
            <a
              href="https://www.linkedin.com/in/yeabtsega-matewos-b286553b7"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="
                rounded-md
                p-1
                text-text
                transition-colors
                hover:text-secondary
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-primary
              "
            >
              <FaLinkedin size={24} aria-hidden="true" />
            </a>

            <a
              href="https://github.com/Yeabtsega96"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="
                rounded-md
                p-1
                text-text
                transition-colors
                hover:text-secondary
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-primary
              "
            >
              <FaGithub size={24} aria-hidden="true" />
            </a>

            <a
              href="https://t.me/YeabtsegaM"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram profile"
              className="
                rounded-md
                p-1
                text-text
                transition-colors
                hover:text-secondary
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-primary
              "
            >
              <FaTelegram size={24} aria-hidden="true" />
            </a>
          </nav>
        </div>

        {/* Availability */}
        <p className="max-w-md text-md font-semibold leading-relaxed text-text">
          I&apos;m available for both local and international projects and usually
          respond within{" "}
          <strong className="text-heading">
            1–2 business days.
          </strong>
        </p>
      </section>
    </main>
  );
}