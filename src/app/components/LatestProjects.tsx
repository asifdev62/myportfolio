import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import { latestProjects } from "@/app/data/projects";
import { FiArrowUpRight } from "react-icons/fi";
import { buttonArrow, projectGrid, sectionPadding } from "@/app/lib/styles";
import { ButtonLink } from "./ui/Button";

export default function LatestProjects() {
  return (
    <section
      aria-labelledby="latest-projects-heading"
      className={`border-b border-line bg-white ${sectionPadding}`}
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Selected work"
          title={
            <>
              Flagship <span className="italic text-accent">projects</span>
            </>
          }
          description="Two flagship full-stack applications I built end to end — each with a live demo, source code, and a case study covering the decisions behind it."
          id="latest-projects-heading"
          className="mb-12"
        />

        {/* Same grid as /projects, so featured cards keep an identical size. */}
        <Reveal group className={projectGrid}>
          {latestProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} featured />
          ))}
        </Reveal>

        <div className="mt-12 flex justify-center">
          <ButtonLink href="/projects">
            View all projects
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
