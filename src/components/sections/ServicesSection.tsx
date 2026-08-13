import Card from "../ui/Card";
import SectionBadge from "../ui/SectionBadge";

import { services } from "@/data/services";
import { Check } from "lucide-react";

export default function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="flex flex-col gap-8 md:gap-16"
    >
      {/* Section Header */}
      <header className="flex flex-col gap-6">
        <SectionBadge>Services</SectionBadge>

        <h2
          id="services-heading"
          className="
            text-3xl
            font-bold
            text-heading
            md:text-4xl
            lg:text-5xl
          "
        >
          What I build for you
        </h2>

        <p
          className="
            max-w-3xl
            text-lg
            leading-8
            text-text
            md:text-xl
          "
        >
          From idea to launch, I offer end-to-end web development services
          tailored to your business goals.
        </p>
      </header>

      {/* Services */}
      <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const Icon = service.icon;

          return (
            <li key={service.title}>
              <Card
                className="
                  flex
                  h-full
                  flex-col
                  gap-6
                  p-6
                  hover:bg-surface
                "
              >
                {/* Icon */}
                <span
                  aria-hidden="true"
                  className="
                    flex
                    h-11
                    w-11
                    items-center
                    justify-center
                    self-start
                    rounded-md
                    bg-(--accent1)/10
                    text-text
                  "
                >
                  <Icon size={22} strokeWidth={1.8} />
                </span>

                {/* Title */}
                <h3
                  className="
                    text-lg
                    font-semibold
                    text-heading
                    md:text-xl
                  "
                >
                  {service.title}
                </h3>

                {/* Description */}
                <p
                  className="
                    text-base
                    leading-7
                    text-text
                  "
                >
                  {service.longDescription}
                </p>

                {/* Features */}
                <ul
                  aria-label={`${service.title} features`}
                  className="mt-auto flex flex-col gap-4"
                >
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="
                        flex
                        items-start
                        gap-3
                        text-sm
                        leading-6
                        text-text
                      "
                    >
                      <span
                        aria-hidden="true"
                        className="
                          mt-0.5
                          flex
                          h-5
                          w-5
                          shrink-0
                          items-center
                          justify-center
                          rounded-full
                          bg-(--success)/10
                          text-success
                        "
                      >
                        <Check size={12} strokeWidth={3} />
                      </span>

                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </li>
          );
        })}
      </ul>
    </section>
  );
}