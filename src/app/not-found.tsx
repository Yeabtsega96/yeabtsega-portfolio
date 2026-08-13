import Link from "next/link";
import { ArrowRight, Home, SearchX } from "lucide-react";

import Button from "@/components/ui/Button";
import SectionBadge from "@/components/ui/SectionBadge";

export default function NotFound() {
  return (
    <main
      className="
        flex
        min-h-[calc(100vh-5rem)]
        w-full
        items-center
        justify-center
        px-6
        py-16
        md:px-16
        md:py-24
      "
    >
      <section
        aria-labelledby="not-found-heading"
        className="
          mx-auto
          flex
          w-full
          max-w-3xl
          flex-col
          items-center
          text-center
        "
      >
        {/* Icon / Status */}
        <div
          aria-hidden="true"
          className="
            flex
            h-20
            w-20
            items-center
            justify-center
            rounded-3xl
            border
            border-border
            bg-surface
            text-primary
            shadow-sm
            md:h-24
            md:w-24
          "
        >
          <SearchX
            size={38}
            strokeWidth={1.5}
          />
        </div>

        {/* Badge */}
        <div className="mt-8">
          <SectionBadge>
            404 · Page Not Found
          </SectionBadge>
        </div>

        {/* Heading */}
        <h1
          id="not-found-heading"
          className="
            mt-6
            max-w-2xl
            text-4xl
            font-bold
            leading-tight
            tracking-tight
            text-heading
            md:text-5xl
            lg:text-6xl
          "
        >
          Looks like this page
          <span className="text-primary"> went offline.</span>
        </h1>

        {/* Description */}
        <p
          className="
            mt-6
            max-w-xl
            text-base
            leading-7
            text-text
            md:text-lg
          "
        >
          The page you&apos;re looking for doesn&apos;t exist, may have been
          moved, or the URL might be incorrect.
        </p>

        {/* Actions */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="
              rounded-xl
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-primary
              focus-visible:ring-offset-2
            "
          >
            <Button className="gap-2">
              <Home
                size={18}
                aria-hidden="true"
              />
              Back to Home
            </Button>
          </Link>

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
            <Button
              variant="outline"
              className="gap-2"
            >
              Explore Projects
              <ArrowRight
                size={18}
                aria-hidden="true"
              />
            </Button>
          </Link>
        </div>

        {/* Small developer-style message */}
        <div
          className="
            mt-16
            w-full
            max-w-xl
            rounded-2xl
            border
            border-border
            bg-surface
            p-6
            text-left
          "
        >
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="
                h-2
                w-2
                rounded-full
                bg-success
              "
            />

            <p className="text-sm font-medium text-heading">
              Nothing to debug here.
            </p>
          </div>

          <p
            className="
              mt-3
              text-sm
              leading-6
              text-(--muted)
            "
          >
            Try heading back home or take a look at some of the projects I&apos;ve
            built.
          </p>
        </div>
      </section>
    </main>
  );
}