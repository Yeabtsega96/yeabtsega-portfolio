import Card from "../ui/Card";
import SectionBadge from "../ui/SectionBadge";
import Button from "../ui/Button";

import { projects } from "@/data/projects";
import Image from "next/image";
import Link from "next/link";

export default function FeaturedProjects() {
  const featuredProjects = projects.slice(0, 3);

  return (
    <section
      aria-labelledby="featured-projects-heading"
      className="flex flex-col gap-16 bg-surface"
    >
      {/* Section Header */}
      <header className="flex flex-col gap-8">
        <SectionBadge>Featured Work</SectionBadge>

        <h2
          id="featured-projects-heading"
          className="
            max-w-175
            text-2xl
            font-bold
            text-heading
            md:text-3xl
            lg:text-4xl
          "
        >
          Projects that deliver results
        </h2>

        <p className="max-w-150 text-md text-text md:text-lg">
          Each project is built with performance, scalability, and real
          business outcomes in mind.
        </p>
      </header>

      {/* Projects */}
      <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {featuredProjects.map((project) => (
          <li key={project.slug}>
            <Card className="flex h-full flex-col overflow-hidden">
              {/* Project Image */}
              <Link
                href={`/projects/${project.slug}`}
                className="
                  block
                  overflow-hidden
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-primary
                  focus-visible:ring-inset
                "
                aria-label={`View ${project.title} project`}
              >
                <Image
                  src={project.thumbnail}
                  alt={`Screenshot of ${project.title}`}
                  width={1200}
                  height={800}
                  sizes="
                    (max-width: 768px) 100vw,
                    (max-width: 1024px) 50vw,
                    33vw
                  "
                  className="
                    aspect-3/2
                    w-full
                    object-cover
                    transition-transform
                    duration-300
                    hover:scale-[1.02]
                  "
                />
              </Link>

              {/* Content */}
              <article className="flex flex-1 flex-col gap-4 p-6">
                <h3 className="text-xl font-semibold text-heading">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="
                      rounded-sm
                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-primary
                    "
                  >
                    {project.title}
                  </Link>
                </h3>

                <p className="text-md leading-6 text-text">
                  {project.shortDescription}
                </p>

                {/* Technologies */}
                <ul
                  aria-label={`${project.title} technologies`}
                  className="flex flex-wrap gap-2"
                >
                  {project.technologies.map((technology) => (
                    <li key={technology}>
                      <SectionBadge>{technology}</SectionBadge>
                    </li>
                  ))}
                </ul>

                {/* Actions */}
                <div className="mt-auto flex flex-wrap gap-4 pt-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        inline-flex
                        items-center
                        justify-center
                        rounded-xl
                        bg-primary
                        px-5
                        py-3
                        font-medium
                        text-white
                        transition-colors
                        hover:bg-primary-hover
                        focus-visible:outline-none
                        focus-visible:ring-2
                        focus-visible:ring-primary
                        focus-visible:ring-offset-2
                      "
                    >
                      Live Demo
                      <span className="sr-only">
                        {" "}
                        for {project.title}
                      </span>
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        inline-flex
                        items-center
                        justify-center
                        rounded-xl
                        border
                        border-border
                        px-5
                        py-3
                        font-medium
                        text-heading
                        transition-colors
                        hover:bg-surface
                        focus-visible:outline-none
                        focus-visible:ring-2
                        focus-visible:ring-primary
                        focus-visible:ring-offset-2
                      "
                    >
                      GitHub
                      <span className="sr-only">
                        {" "}
                        repository for {project.title}
                      </span>
                    </a>
                  )}
                </div>
              </article>
            </Card>
          </li>
        ))}
      </ul>

      {/* View All */}
      <div className="flex justify-center">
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
          <Button variant="primary" size="md" className="px-16">
            View All Projects
          </Button>
        </Link>
      </div>
    </section>
  );
}