import PageHeader from "./PageHeader";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import {
  fullStackProjects,
  otherProjects,
  projects,
} from "@/app/data/projects";
import { FiArrowUpRight } from "react-icons/fi";
import { buttonArrow, projectGrid, sectionPadding } from "@/app/lib/styles";
import { ButtonLink } from "./ui/Button";

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className={`scroll-mt-24 bg-white ${sectionPadding}`}
    >
      <div className="mx-auto max-w-7xl">
        <PageHeader
          id="projects-heading"
          eyebrow="Portfolio"
          title={
            <>
              All <span className="italic text-accent">projects</span>
            </>
          }
          description="Eight projects spanning hiring, tuition, books, travel, market data, news, fitness, and reading. Each one links to its live demo, source code, and a detailed case study."
          meta={[
            `${String(projects.length).padStart(2, "0")} projects`,
            `${String(fullStackProjects.length).padStart(2, "0")} full-stack`,
            "Case studies",
          ]}
        />

        {/* Full-stack group: frontend plus a separate backend repository. */}
        <div id="full-stack-projects">
          <SectionHeading
            as="h2"
            align="left"
            eyebrow="Frontend + backend"
            title="Full-stack projects"
            description="Applications with a Next.js frontend, a separate backend API, and a real database behind them."
            className="mb-8"
          />

          <Reveal group className={projectGrid}>
            {fullStackProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} featured />
            ))}
          </Reveal>
        </div>

        {/* Remaining work, visually separated from the full-stack group. */}
        <div className="mt-16 border-t border-line pt-14 sm:mt-20 sm:pt-16">
          <SectionHeading
            as="h2"
            align="left"
            eyebrow="More work"
            title="Other projects"
            description="Client-side and API-driven builds focused on frontend architecture, data presentation, and interaction design."
            className="mb-8"
          />

          <Reveal group className={projectGrid}>
            {otherProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </Reveal>
        </div>

        <div className="mt-12 flex justify-center">
          <ButtonLink href="/contact" variant="secondary">
            Discuss a project
            <FiArrowUpRight
              aria-hidden="true"
              className={buttonArrow}
              size={18}
            />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
