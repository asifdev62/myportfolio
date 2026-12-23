import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import TimelineCursor from "./TimelineCursor";
import { sectionPadding } from "@/app/lib/styles";

interface Service {
  title: string;
  description: string;
  capabilities: string[];
}

const services: Service[] = [
  {
    title: "Frontend Development",
    description:
      "Responsive, accessible interfaces built with a component-first approach.",
    capabilities: [
      "Responsive UI Development",
      "React.js & Next.js",
      "TypeScript",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend Development",
    description:
      "Server-side logic, data models, and the APIs that power the product.",
    capabilities: [
      "Node.js & Express.js",
      "REST API Development",
      "MongoDB",
      "JWT & Better Auth",
    ],
  },
  {
    title: "Full-Stack Development",
    description:
      "Connecting the interface and the server into one dependable application.",
    capabilities: [
      "Frontend and Backend Integration",
      "API Integration",
      "Database Management",
      "Secure Web Applications",
    ],
  },
];

export default function WhatIDo() {
  return (
    <section
      id="what-i-do"
      aria-labelledby="what-i-do-heading"
      className={`scroll-mt-24 border-b border-line bg-surface ${sectionPadding}`}
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
        <div>
          <SectionHeading
            align="left"
            eyebrow="How I work"
            title={
              <>
                From interface <span className="italic text-accent">to API</span>
              </>
            }
            description="I build the whole path a feature takes — the interface, the API, the data model, and the access rules around it."
            id="what-i-do-heading"
          />

          <Reveal delay={120} className="mt-8">
            <Link
              href="/skills"
              className="group inline-flex items-center gap-2 rounded text-sm font-semibold text-accent transition duration-200 ease-out-quint hover:text-accent-strong focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              See the full skill set
              <ArrowRight
                aria-hidden="true"
                size={16}
                className="transition-transform duration-200 ease-out-quint group-hover:translate-x-0.5"
              />
            </Link>
          </Reveal>
        </div>

        <ol
          data-timeline
          className="relative space-y-9 border-l border-line pl-6 sm:pl-8"
        >
          {services.map(({ title, description, capabilities }, index) => (
            <li key={title} className="relative">
              <span
                aria-hidden="true"
                data-timeline-marker
                className="absolute -left-[1.6rem] top-1.5 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-line ring-4 ring-surface sm:-left-[2.1rem]"
              />

              <Reveal delay={index * 90}>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <span className="rounded-full border border-accent/20 bg-accent-soft px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                    Service
                  </span>
                </div>

                <h3 className="mt-2 text-lg font-semibold tracking-tight text-ink">
                  {title}
                </h3>

                <p className="mt-0.5 text-xs font-medium text-ink-soft">
                  {description}
                </p>

                <ul className="mt-3 space-y-1.5">
                  {capabilities.map((capability) => (
                    <li
                      key={capability}
                      className="flex items-start gap-2 text-sm leading-6 text-ink-soft"
                    >
                      <Check
                        aria-hidden="true"
                        size={14}
                        strokeWidth={2}
                        className="mt-1 shrink-0 text-accent"
                      />
                      {capability}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}

          <TimelineCursor />
        </ol>
      </div>
    </section>
  );
}
