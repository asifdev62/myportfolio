import PageHeader from "./PageHeader";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import { fullStackProjects, projects } from "@/app/data/projects";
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
              Full-stack <span className="italic text-accent">projects</span>
            </>
          }
          description="Five deployed applications, each pairing a Next.js App Router frontend with a separate Express API and MongoDB. Every project links to its live demo, source code, and an in-depth case study."
          meta={[
            `${String(projects.length).padStart(2, "0")} projects`,
            `${String(fullStackProjects.length).padStart(2, "0")} full-stack`,
            "Live demos + source",
          ]}
        />

        <Reveal group className={projectGrid}>
          {fullStackProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </Reveal>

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
