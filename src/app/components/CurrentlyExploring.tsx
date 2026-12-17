import {
  Box,
  Database,
  FlaskConical,
  Gauge,
  Network,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import TimelineCursor from "./TimelineCursor";
import { sectionPadding } from "@/app/lib/styles";

interface ExploringTopic {
  title: string;
  note: string;
  Icon: LucideIcon;
}

/**
 * The next layer beyond feature delivery. Keep these ahead of the stack in
 * `data/projects.ts` — repeating a claimed skill here reads as a beginner.
 */
const topics: ExploringTopic[] = [
  {
    title: "Testing & quality",
    note: "Vitest and Playwright for the flows that matter.",
    Icon: FlaskConical,
  },
  {
    title: "CI/CD pipelines",
    note: "GitHub Actions running lint, typecheck, and build.",
    Icon: Workflow,
  },
  {
    title: "Containers",
    note: "Packaging the API with Docker for repeatable deploys.",
    Icon: Box,
  },
  {
    title: "Relational modelling",
    note: "PostgreSQL and Prisma alongside MongoDB.",
    Icon: Database,
  },
  {
    title: "Performance",
    note: "Core Web Vitals, caching, and smaller payloads.",
    Icon: Gauge,
  },
  {
    title: "System design",
    note: "API boundaries, failure modes, and scaling reads.",
    Icon: Network,
  },
];

export default function CurrentlyExploring() {
  return (
    <section
      id="currently-exploring"
      aria-labelledby="currently-exploring-heading"
      className={`scroll-mt-24 border-b border-line bg-surface-alt ${sectionPadding}`}
    >
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-16">
        <SectionHeading
          eyebrow="What's next"
          title={
            <>
              Currently <span className="italic text-accent">learning</span>
            </>
          }
          description="The engineering practices I am studying next — testing, delivery, and the systems behind applications that already work."
          id="currently-exploring-heading"
          align="left"
        />

        <ol
          data-timeline
          className="relative space-y-5 border-l border-line pl-6 sm:pl-8"
        >
          {topics.map(({ title, note, Icon }, index) => (
            <li key={title} className="relative">
              <span
                aria-hidden="true"
                data-timeline-marker
                className="absolute -left-[1.6rem] top-1.5 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-line ring-4 ring-surface sm:-left-[2.1rem]"
              />

              <Reveal delay={index * 80} variant="card">
                <article className="group flex h-full items-start gap-3 border-b border-accent bg-white p-4 transition duration-300 ease-out-quint hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-[0_18px_35px_-28px_rgba(20,22,16,0.4)]">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent transition duration-300 ease-out-quint group-hover:bg-accent group-hover:text-white">
                    <Icon aria-hidden="true" size={17} strokeWidth={1.75} />
                  </span>

                  <div>
                    <h3 className="text-sm font-semibold leading-6 tracking-tight text-ink">
                      {title}
                    </h3>
                    <p className="mt-0.5 text-xs leading-5 text-muted">
                      {note}
                    </p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}

          <TimelineCursor />
        </ol>
      </div>
    </section>
  );
}
