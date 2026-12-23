export const instant = false;
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  FiArrowLeft,
  FiArrowUpRight,
  FiCheck,
  FiGithub,
  FiServer,
} from "react-icons/fi";
import {
  getProject,
  getRelatedProjects,
  projects,
} from "@/app/data/projects";
import ProjectCard from "@/app/components/ProjectCard";
import ProjectArchitecture from "@/app/components/ProjectArchitecture";
import Reveal from "@/app/components/Reveal";
import { buttonArrow, projectGrid } from "@/app/lib/styles";
import { pageMetadata } from "@/app/lib/metadata";
import { ButtonLink } from "@/app/components/ui/Button";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata(
  props: PageProps<"/projects/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProject(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return pageMetadata({
    title: project.name,
    description: project.summary,
    path: `/projects/${slug}`,
    image: project.image
      ? {
          url: project.image,
          width: project.imageWidth,
          height: project.imageHeight,
          alt: `${project.name} project screenshot`,
        }
      : undefined,
  });
}

export default async function ProjectDetailsPage(
  props: PageProps<"/projects/[slug]">,
) {
  const { slug } = await props.params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = getRelatedProjects(project.slug);

  return (
    <article className="bg-white">
      {/* Case-study header */}
      <header className="border-b border-line bg-surface px-5 pb-14 pt-10 sm:px-8 sm:pt-14 lg:px-12">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-accent transition hover:text-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <FiArrowLeft aria-hidden="true" size={16} />
            Back to all projects
          </Link>

          <div className="mt-8 flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-accent/40" />
            <p className="eyebrow">Case study</p>
          </div>

          <h1 className="mt-5 font-display text-[clamp(2.75rem,6vw,4.5rem)] leading-[0.98] tracking-[-0.02em] text-ink">
            {project.name}
          </h1>

          {project.alternateName ? (
            <p className="mt-2 text-lg font-medium text-accent">
              {project.alternateName}
            </p>
          ) : null}

          <p className="mt-5 max-w-2xl text-base leading-8 text-muted sm:text-lg">
            {project.tagline}
          </p>

          <dl className="mt-7 grid gap-x-10 gap-y-4 border-y border-line py-5 sm:grid-cols-3">
            <div>
              <dt className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-muted">
                Year
              </dt>
              <dd className="mt-1 text-sm font-semibold text-ink">
                {project.year}
              </dd>
            </div>

            <div>
              <dt className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-muted">
                My role
              </dt>
              <dd className="mt-1 text-sm font-semibold text-ink">
                {project.role}
              </dd>
            </div>

            <div>
              <dt className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-muted">
                Status
              </dt>
              <dd className="mt-1 text-sm font-semibold text-accent">
                Live · source available
              </dd>
            </div>
          </dl>

          <ul className="mt-6 flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <li
                key={tech}
                className="rounded-lg border border-line bg-white px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink-soft"
              >
                {tech}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={project.liveUrl} external>
              Live demo
              <FiArrowUpRight
                aria-hidden="true"
                className={buttonArrow}
                size={18}
              />
            </ButtonLink>

            <ButtonLink
              href={project.repoUrl}
              external
              variant="secondary"
            >
              <FiGithub aria-hidden="true" size={18} />
              GitHub repository
            </ButtonLink>

            {project.backendRepoUrl ? (
              <ButtonLink
                href={project.backendRepoUrl}
                external
                variant="secondary"
              >
                <FiServer aria-hidden="true" size={18} />
                Backend repository
              </ButtonLink>
            ) : null}
          </div>

          {project.demoAccounts && project.demoAccounts.length > 0 ? (
            <div className="mt-8 rounded-2xl border border-accent/25 bg-white p-5">
              <p className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-accent"
                />
                Try the demo
              </p>
              <p className="mt-2 text-sm leading-6 text-muted">
                Seeded accounts for exploring each role on the live deployment.
              </p>
              <ul className="mt-4 grid gap-2 sm:grid-cols-3">
                {project.demoAccounts.map((account) => (
                  <li
                    key={`${account.role}-${account.email}`}
                    className="rounded-xl border border-line bg-surface p-3"
                  >
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">
                      {account.role}
                    </p>
                    <p className="mt-2 break-all font-mono text-[11px] leading-5 text-ink-soft">
                      {account.email}
                    </p>
                    <p className="break-all font-mono text-[11px] leading-5 text-muted">
                      {account.password}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {project.image ? (
            <div className="mt-10 overflow-hidden rounded-2xl border border-line bg-white shadow-[0_30px_80px_-50px_rgba(20,22,16,0.5)]">
              <Image
                src={project.image}
                alt={`${project.name} project screenshot`}
                width={project.imageWidth ?? 1920}
                height={project.imageHeight ?? 860}
                priority
                className="h-auto w-full object-cover object-top"
              />
            </div>
          ) : null}
        </div>
      </header>

      {/* Case-study body */}
      <div className="mx-auto max-w-4xl space-y-12 px-5 py-14 sm:px-8 sm:py-16 lg:px-12">
        <section>
          <h2 className="font-display text-2xl leading-tight tracking-[-0.01em] text-ink sm:text-3xl">
            Project overview
          </h2>
          <p className="mt-4 text-base leading-8 text-muted sm:text-lg">
            {project.overview}
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl leading-tight tracking-[-0.01em] text-ink sm:text-3xl">
            Architecture at a glance
          </h2>
          <p className="mt-4 text-base leading-8 text-muted sm:text-lg">
            How the frontend, API, and data layer fit together, and where
            authentication and access control sit.
          </p>
          <ProjectArchitecture tech={project.tech} />
        </section>

        <section>
          <h2 className="font-display text-2xl leading-tight tracking-[-0.01em] text-ink sm:text-3xl">
            The problem it addresses
          </h2>
          <p className="mt-4 text-base leading-8 text-muted sm:text-lg">
            {project.problem}
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl leading-tight tracking-[-0.01em] text-ink sm:text-3xl">
            Key features
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-3 rounded-2xl border border-line bg-surface p-4"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-sm text-accent">
                  <FiCheck aria-hidden="true" />
                </span>
                <span className="text-sm leading-6 text-ink-soft">
                  {feature}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-display text-2xl leading-tight tracking-[-0.01em] text-ink sm:text-3xl">
            Technologies used
          </h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <li
                key={tech}
                className="rounded-xl border border-line bg-white px-4 py-2 text-sm font-medium text-ink-soft"
              >
                {tech}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-display text-2xl leading-tight tracking-[-0.01em] text-ink sm:text-3xl">
            My implementation
          </h2>
          <p className="mt-4 text-base leading-8 text-muted sm:text-lg">
            {project.implementation}
          </p>
        </section>

        {project.metrics && project.metrics.length > 0 ? (
          <section>
            <h2 className="font-display text-2xl leading-tight tracking-[-0.01em] text-ink sm:text-3xl">
              Impact at a glance
            </h2>
            <dl className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-line bg-surface p-4"
                >
                  <dd className="font-display text-3xl leading-none text-accent">
                    {metric.value}
                  </dd>
                  <dt className="mt-2 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
                    {metric.label}
                  </dt>
                </div>
              ))}
            </dl>
          </section>
        ) : null}

        {project.challenges && project.challenges.length > 0 ? (
          <section>
            <h2 className="font-display text-2xl leading-tight tracking-[-0.01em] text-ink sm:text-3xl">
              What was hard
            </h2>
            <ul className="mt-6 space-y-4">
              {project.challenges.map((challenge) => (
                <li key={challenge} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent"
                  />
                  <span className="text-base leading-8 text-muted">
                    {challenge}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {project.whatIdChange ? (
          <section className="rounded-2xl border border-line border-l-2 border-l-accent bg-surface p-5 sm:p-6">
            <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
              What I&apos;d improve next
            </h2>
            <p className="mt-3 text-base leading-8 text-ink-soft">
              {project.whatIdChange}
            </p>
          </section>
        ) : null}

        <section>
          <h2 className="font-display text-2xl leading-tight tracking-[-0.01em] text-ink sm:text-3xl">
            Technical decisions
          </h2>
          <ul className="mt-6 space-y-4">
            {project.decisions.map((decision) => (
              <li key={decision} className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent"
                />
                <span className="text-base leading-8 text-muted">
                  {decision}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Related projects */}
      <section
        aria-labelledby="related-projects-heading"
        className="border-t border-line bg-surface px-5 py-16 sm:px-8 sm:py-20 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-accent/40" />
            <p className="eyebrow">More work</p>
          </div>

          <h2
            id="related-projects-heading"
            className="mt-5 font-display text-[clamp(2.1rem,4vw,3.25rem)] leading-[1.02] tracking-[-0.02em] text-ink"
          >
            Related projects
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-8 text-muted sm:text-lg">
            More of the work I&apos;ve built.
          </p>

          <Reveal group className={`mt-10 ${projectGrid}`}>
            {relatedProjects.map((related) => (
              <ProjectCard key={related.slug} project={related} />
            ))}
          </Reveal>

          <div className="mt-10 flex justify-center">
            <ButtonLink href="/projects" variant="secondary">
              <FiArrowLeft aria-hidden="true" size={18} />
              Back to all projects
            </ButtonLink>
          </div>
        </div>
      </section>
    </article>
  );
}
