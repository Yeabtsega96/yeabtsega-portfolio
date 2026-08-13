import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { notFound } from "next/navigation";

import { projects } from "@/data/projects";
import ButtonLink from "@/components/ui/ButtonLink";
import SectionBadge from "@/components/ui/SectionBadge";
import ProjectGallery from "@/components/ui/ProjectGallery";
import ContactSection from "@/components/sections/ContactSection";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;

  const project = projects.find((project) => project.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} | Yeabtsega Matewos`,
    description: project.shortDescription,
    openGraph: {
      title: project.title,
      description: project.shortDescription,
      images: [
        {
          url: project.thumbnail,
          alt: `${project.title} project preview`,
        },
      ],
    },
  };
}

export default async function ProjectDetail({ params }: Props) {
  const { slug } = await params;

  const project = projects.find(
    (project) => project.slug === slug
  );

  if (!project) {
    notFound();
  }

  return (
    <main>
      {/* Hero */}
      <section
        aria-labelledby="project-title"
        className="mx-auto w-full max-w-7xl px-6 py-12 md:px-16 md:py-16"
      >
        <Link
          href="/projects"
          className="
            mb-12
            inline-flex
            items-center
            gap-2
            rounded-sm
            text-sm
            text-(--text)
            transition-colors
            hover:text-(--primary)
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-(--primary)
          "
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back to projects
        </Link>

        <div className="max-w-4xl">
          <SectionBadge>
            {project.category}
          </SectionBadge>

          <h1
            id="project-title"
            className="
              mt-6
              text-3xl
              font-bold
              tracking-tight
              text-(--heading)
              md:text-4xl
              lg:text-5xl
            "
          >
            {project.title}
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-(--text)">
            {project.shortDescription}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            {project.liveUrl && (
              <ButtonLink
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} live demo (opens in a new tab)`}
              >
                Live Demo
                <ExternalLink
                  size={16}
                  aria-hidden="true"
                  className="ml-2"
                />
              </ButtonLink>
            )}

            {project.githubUrl && (
              <ButtonLink
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                aria-label={`View ${project.title} source code on GitHub (opens in a new tab)`}
              >
                GitHub
              </ButtonLink>
            )}
          </div>
        </div>
      </section>

      {/* Problem / Solution / Features / Video */}
      <section
        aria-labelledby="project-overview"
        className="
          mx-auto
          grid
          w-full
          max-w-7xl
          grid-cols-1
          gap-12
          px-6
          py-16
          md:px-16
          lg:grid-cols-2
          lg:items-start
        "
      >
        <h2 id="project-overview" className="sr-only">
          Project overview
        </h2>

        {/* Content */}
        <div className="order-2 flex flex-col gap-12 lg:order-1">
          <section>
            <p className="mb-3 text-sm font-medium uppercase tracking-wider text-(--secondary)">
              The Problem
            </p>

            <h2 className="mb-4 text-2xl font-semibold text-(--heading)">
              What needed to be solved?
            </h2>

            <p className="leading-7 text-(--text)">
              {project.problem}
            </p>
          </section>

          <section>
            <p className="mb-3 text-sm font-medium uppercase tracking-wider text-(--secondary)">
              The Solution
            </p>

            <h2 className="mb-4 text-2xl font-semibold text-(--heading)">
              How I approached it
            </h2>

            <p className="leading-7 text-(--text)">
              {project.solution}
            </p>
          </section>

          <section>
            <p className="mb-3 text-sm font-medium uppercase tracking-wider text-(--secondary)">
              Key Features
            </p>

            <h2 className="mb-4 text-2xl font-semibold text-(--heading)">
              What the project includes
            </h2>

            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="
                    rounded-xl
                    border
                    border-(--border)
                    p-4
                    text-(--text)
                  "
                >
                  {feature}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Video */}
        {project.video && (
          <div className="order-1 lg:sticky lg:top-24 lg:order-2">
            <div className="overflow-hidden rounded-2xl border border-(--border) bg-black">
              <video
                controls
                preload="metadata"
                playsInline
                className="aspect-video w-full object-cover"
                aria-label={`${project.title} project demonstration`}
              >
                <source
                  src={project.video}
                  type="video/mp4"
                />

                Your browser does not support the video element.
              </video>
            </div>
          </div>
        )}
      </section>

      {/* Design & Development */}
      <section
        aria-labelledby="project-gallery-heading"
        className="bg-(--surface)"
      >
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-6 py-20 md:px-16">
          <div>
            <p className="mb-3 text-sm font-medium uppercase tracking-wider text-(--secondary)">
              Design & Development
            </p>

            <h2
              id="project-gallery-heading"
              className="text-3xl font-bold text-(--heading) md:text-4xl"
            >
              Inside the project
            </h2>
          </div>

          <ProjectGallery images={project.images} />
        </div>
      </section>

      {/* Technology & Challenges */}
      <section
        aria-labelledby="technology-heading"
        className="mx-auto w-full max-w-7xl px-6 py-20 md:px-16"
      >
        <div>
          <p className="mb-3 text-sm font-medium uppercase tracking-wider text-(--secondary)">
            Technology
          </p>

          <h2
            id="technology-heading"
            className="mb-8 text-3xl font-bold text-(--heading)"
          >
            Built with
          </h2>

          <div
            className="flex flex-wrap gap-3"
            aria-label="Technologies used"
          >
            {project.technologies.map((technology) => (
              <SectionBadge key={technology}>
                {technology}
              </SectionBadge>
            ))}
          </div>
        </div>

        {/* Challenges */}
        <section
          aria-labelledby="challenges-heading"
          className="mt-20"
        >
          <p className="mb-3 text-sm font-medium uppercase tracking-wider text-(--secondary)">
            The Challenge
          </p>

          <h2
            id="challenges-heading"
            className="mb-8 text-3xl font-bold text-(--heading)"
          >
            What I learned
          </h2>

          <ul className="grid gap-4 md:grid-cols-2">
            {project.challenges.map((challenge, index) => (
              <li
                key={challenge}
                className="
                  rounded-2xl
                  border
                  border-(--border)
                  p-6
                "
              >
                <span
                  aria-hidden="true"
                  className="text-sm text-(--muted)"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <p className="mt-3 text-(--text)">
                  {challenge}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 md:px-16">
        <ContactSection />
      </section>
    </main>
  );
}
