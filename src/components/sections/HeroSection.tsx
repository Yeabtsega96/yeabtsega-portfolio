import Link from "next/link";
import Image from "next/image";
import { ArrowRight, DotIcon } from "lucide-react";

import Button from "../ui/Button";
import SectionBadge from "../ui/SectionBadge";

export default function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="
        mx-auto
        flex
        w-full
        flex-col
        items-center
        gap-12
        py-12
        md:gap-16
        md:py-24
        lg:flex-row
        lg:justify-between
      "
    >
      {/* Content */}
      <div className="flex w-full max-w-2xl flex-col gap-8">
        {/* Availability */}
        <SectionBadge>
          <DotIcon
            size={20}
            aria-hidden="true"
            className="text-success"
          />
          Available for new projects
        </SectionBadge>

        {/* Heading + Description */}
        <div className="flex flex-col gap-6">
          <h1
            id="hero-heading"
            className="
              text-3xl
              font-bold
              leading-tight
              tracking-tight
              text-heading
              md:text-4xl
              lg:text-5xl
              xl:text-6xl
            "
          >
            Building modern web applications that help businesses grow
            online.
          </h1>

          <p
            className="
              max-w-xl
              text-lg
              leading-8
              text-text
              md:text-xl
            "
          >
            I design and develop fast, responsive, SEO-friendly websites using
            React, Next.js, and modern technologies.
          </p>
        </div>

        {/* CTA */}
        <div className="flex flex-wrap gap-4">
          <Link
            href="/projects"
            className="
              rounded-xl
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-primary
              focus-visible:ring-offset-2
            "
          >
            <Button className="gap-2 font-bold">
              View Projects
              <ArrowRight
                size={20}
                aria-hidden="true"
              />
            </Button>
          </Link>

          <Link
            href="/contact"
            className="
              rounded-xl
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-primary
              focus-visible:ring-offset-2
            "
          >
            <Button
              variant="outline"
              className="bg-background"
            >
              Hire Me
            </Button>
          </Link>
        </div>
      </div>

      {/* Profile Image */}
      <div
        className="
          relative
          h-105
          w-full
          max-w-107
          overflow-hidden
          rounded-t-4xl
          rounded-bl-4xl
          rounded-br-[160px]
          border
          border-border
          bg-linear-to-bl
          from-(--accent1)
          to-(--accent2)
          md:h-130
        "
      >
        <Image
          src="/images/portifolio-img.png"
          alt="Yeabtsega Matewos, web developer"
          fill
          priority
          fetchPriority="high"
          sizes="(max-width: 768px) 100vw, 430px"
          className="
            object-cover
            object-bottom
          "
        />
      </div>
    </section>
  );
}