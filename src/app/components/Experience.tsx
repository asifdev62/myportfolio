import Link from "next/link";
import { ArrowUpRight, Check, FileText } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import TimelineCursor from "./TimelineCursor";
import { ButtonLink } from "./ui/Button";
import { getProject } from "@/app/data/projects";
import { site } from "@/app/data/site";
import { buttonArrow, sectionPadding } from "@/app/lib/styles";

interface Milestone {
  period: string;
  title: string;
  role: string;
  summary: string;
  points: string[];
  /** Project slugs shipped during this stage, linked to their case studies. */
  projects?: string[];
  current?: boolean;
}

/**
 * The dates come from the first and last commits of each repository, so the
 * timeline stays verifiable instead of aspirational.
 */
const milestones: Milestone[] = [
  {
    period: "Nov – Dec 2026",
    title: "Flagship full-stack platforms",
    role: "Solo developer — data model, API, auth, payments, deployment",
    summary:
      "HireLoop and MentorLagbe pair a Next.js frontend with a separate Express API and MongoDB, and each ships three role-specific dashboards.",
    points: [
      "Three role-based dashboards per app, authorized on the server rather than hidden in the UI.",
      "Stripe Checkout subscriptions and plan-gated features, with card data kept out of the database.",
      "Zod-validated API payloads and Better Auth sessions shared between both repositories.",
    ],
    projects: ["hireloop", "mentorlagbe"],
    current: true,
  },
  {
    period: "Oct 2026",
    title: "Authenticated full-stack apps",
    role: "Solo developer — route protection and token verification",
    summary:
      "BookNook and Wanderlust added the account layer: JWT sessions, protected routes, and an Express API that verifies every token.",
    points: [
      "Next.js Proxy checks a session before a protected route renders.",
      "Wanderlust verifies Bearer tokens against Better Auth's remote JWKS with jose, so signing keys can rotate without redeploying the API.",
      "Booking and destination data modelled in MongoDB and read through a REST API.",
    ],
    projects: ["booknook", "wanderlust"],
  },
  {
    period: "Sep – Oct 2026",
    title: "First deployed applications",
    role: "Solo developer — interface, state, and data presentation",
    summary:
      "Four API-driven and client-side apps shipped to production, focused on responsive UI, data presentation, and predictable client state.",
    points: [
      "Bazar Dor and Bangla News 24 render category, listing, and detail routes from a REST API.",
      "FitLog persists a daily plan and saved workouts in localStorage behind a React Context.",
      "Book Vibe keeps reading and wish lists in sync across pages with Recharts statistics.",
    ],
    projects: ["bazar-dor", "bangla-news-24", "fitlog", "book-vibe"],
  },
  {
    period: "Ongoing",
    title: "BSc in Computer Science & Engineering",
    role: "Asian University of Bangladesh",
    summary:
      "Coursework in programming, data structures, algorithms, and databases — applied directly in the applications above.",
    points: [],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className={`scroll-mt-24 border-b border-line bg-surface ${sectionPadding}`}
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Experience"
            title={
              <>
                What I&apos;ve <span className="italic text-accent">shipped</span>
              </>
            }
            description="A history of what I have built and what each stage added — from client-side apps to platforms with authentication, payments, and separate APIs."
            id="experience-heading"
          />

          <Reveal delay={120} className="mt-8">
            <div className="rounded-2xl border border-line bg-white p-5 shadow-[0_2px_12px_-8px_rgba(20,22,16,0.3)]">
              <p className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-accent"
                />
                {site.availability}
              </p>

              <p className="mt-3 text-sm leading-7 text-muted">
                Based in Dhaka, comfortable with remote teams, and available to
                start immediately.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                <ButtonLink href="/contact" size="sm">
                  Get in touch
                  <ArrowUpRight
                    aria-hidden="true"
                    className={buttonArrow}
                    size={16}
                  />
                </ButtonLink>

                <ButtonLink
                  href={site.resumePath}
                  external
                  variant="secondary"
                  size="sm"
                >
                  <FileText aria-hidden="true" size={16} />
                  Resume
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>

        <ol
          data-timeline
          className="relative space-y-9 border-l border-line pl-6 sm:pl-8"
        >
          {milestones.map((milestone, index) => (
            <li
              key={`${milestone.period}-${milestone.title}`}
              className="relative"
            >
              <span
                aria-hidden="true"
                data-timeline-marker
                className="absolute -left-[1.6rem] top-1.5 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-line ring-4 ring-surface sm:-left-[2.1rem]"
              />

              <Reveal delay={index * 90}>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
                    {milestone.period}
                  </p>

                  {milestone.current ? (
                    <span className="rounded-full border border-accent/20 bg-accent-soft px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-accent">
                      Current
                    </span>
                  ) : null}
                </div>

                <h3 className="mt-2 text-lg font-semibold tracking-tight text-ink">
                  {milestone.title}
                </h3>

                <p className="mt-0.5 text-xs font-medium text-ink-soft">
                  {milestone.role}
                </p>

                <p className="mt-2 text-sm leading-7 text-muted">
                  {milestone.summary}
                </p>

                {milestone.points.length > 0 ? (
                  <ul className="mt-3 space-y-1.5">
                    {milestone.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-sm leading-6 text-ink-soft"
                      >
                        <Check
                          aria-hidden="true"
                          size={14}
                          strokeWidth={2}
                          className="mt-1 shrink-0 text-accent"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                ) : null}

                {milestone.projects && milestone.projects.length > 0 ? (
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {milestone.projects.map((slug) => {
                      const project = getProject(slug);
                      if (!project) return null;

                      return (
                        <li key={slug}>
                          <Link
                            href={`/projects/${slug}`}
                            className="group inline-flex items-center gap-1.5 rounded-md border border-line bg-white px-2.5 py-1 text-xs font-medium text-ink-soft transition duration-200 hover:border-accent/40 hover:bg-accent-soft hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                          >
                            {project.name}
                            <ArrowUpRight
                              aria-hidden="true"
                              size={12}
                              className="transition-transform duration-200 ease-out-quint group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                ) : null}
              </Reveal>
            </li>
          ))}

          <TimelineCursor />
        </ol>
      </div>
    </section>
  );
}
