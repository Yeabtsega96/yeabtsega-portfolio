import Image from "next/image";
import Link from "next/link";
import { CornerRightDown } from "lucide-react";

import Card from "@/components/ui/Card";
import SectionBadge from "@/components/ui/SectionBadge";
import ButtonLink from "@/components/ui/ButtonLink";
import ContactSection from "@/components/sections/ContactSection";
import { projects } from "@/data/projects";

export default function ProjectsPage() {
  return (
    <main className="w-full px-6 pt-32 lg:px-16">
      {/* Hero */}
      <section
        aria-labelledby="projects-heading"
        className="mx-auto w-full"
      >
        <div className="py-12">
          <span className="mb-5 inline-flex w-fit rounded-full border border-(--border) bg-(--card) px-4 py-1 text-sm font-semibold uppercase tracking-[0.2em] text-(--primary)">
            My Work
          </span>

          <h1
            id="projects-heading"
            className="text-3xl font-bold leading-tight text-(--heading) md:text-4xl lg:text-5xl"
          >
            Building Modern
            <br />
            Digital Experiences
          </h1>

          <p className="mt-6 max-w-xl text-xl font-medium text-(--text)">
            Projects built with modern technologies for real businesses and
            real users.
          </p>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-(--text)">
            Explore a collection of websites and web applications I have
            designed and developed using modern technologies. Every project
            focuses on performance, scalability, accessibility, and creating
            exceptional user experiences.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href="#projects">
              <span>View Projects</span>
              <CornerRightDown
                size={16}
                aria-hidden="true"
                className="ml-2"
              />
            </ButtonLink>

            <ButtonLink href="/contact" variant="outline">
              Contact Me
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section
        id="projects"
        aria-labelledby="projects-list-heading"
        className="mx-auto w-full scroll-mt-24 py-16"
      >
        <div className="mb-10">
          <h2
            id="projects-list-heading"
            className="text-2xl font-bold text-(--heading) md:text-3xl"
          >
            Featured Projects
          </h2>

          <p className="mt-3 max-w-2xl text-lg text-(--muted)">
            A selection of projects showcasing my approach to design,
            development, performance, and user experience.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article key={project.slug}>
              <Card className="flex h-full flex-col overflow-hidden">
                {/* Project Image */}
                <Link
                  href={`/projects/${project.slug}`}
                  aria-label={`View ${project.title} project`}
                  className="group block overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--primary) focus-visible:ring-inset"
                >
                  <Image
                    src={project.thumbnail}
                    alt={`${project.title} project preview`}
                    width={1200}
                    height={800}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>

                <div className="flex flex-1 flex-col gap-4 p-6">
                  {/* Project Title */}
                  <h3 className="text-lg font-semibold text-(--heading) md:text-xl">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="rounded-sm transition-colors hover:text-(--primary) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--primary)"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  {/* Description */}
                  <p className="text-base leading-7 text-(--text)">
                    {project.shortDescription}
                  </p>

                  {/* Technologies */}
                  <div
                    className="flex flex-wrap gap-2"
                    aria-label="Technologies used"
                  >
                    {project.technologies.map((technology) => (
                      <SectionBadge key={technology}>
                        {technology}
                      </SectionBadge>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="mt-auto flex flex-wrap gap-4 pt-2">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} live demo (opens in a new tab)`}
                    >
                      <span className="inline-flex">
                        <span
                          className={`inline-flex items-center justify-center rounded-xl px-5 py-3 text-base font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--primary) focus-visible:ring-offset-2 
                              bg-(--primary) text-white hover:bg-(--primary-hover)"
                          }`}
                        >
                          Live Demo
                        </span>
                      </span>
                    </a>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} source code on GitHub (opens in a new tab)`}
                      className="inline-flex items-center justify-center rounded-xl border border-(--border) px-5 py-3 text-base font-medium text-(--heading) transition-colors duration-200 hover:bg-(--surface) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--primary) focus-visible:ring-offset-2"
                    >
                      GitHub
                    </a>
                  </div>
                </div>
              </Card>
            </article>
          ))}
        </div>
      </section>

      <ContactSection />
    </main>
  );
}
