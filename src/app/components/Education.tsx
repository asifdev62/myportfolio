import { FaGraduationCap } from "react-icons/fa";
import { FiArrowUpRight, FiAward, FiCalendar, FiGlobe } from "react-icons/fi";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { ButtonLink } from "./ui/Button";
import { buttonArrow, sectionPadding } from "@/app/lib/styles";
import { resume } from "@/app/data/resume";

const focusAreas = [
  "Programming",
  "Data Structures",
  "Algorithms",
  "Databases",
];

export default function Education() {
  const { institution, period, degree, cgpa, languages } = resume.education;

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className={`scroll-mt-24 bg-white ${sectionPadding}`}
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Education"
          title={
            <>
              Academic <span className="italic text-accent">background</span>
            </>
          }
          description="The formal foundation behind the projects you see on this site."
          id="education-heading"
          className="mb-12"
        />

        <Reveal>
          <article className="relative overflow-hidden rounded-3xl bg-ink p-6 text-white shadow-[0_36px_90px_-50px_rgba(20,22,16,0.8)] sm:p-9 lg:p-10">
            {/* Decorative accents */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <span className="absolute -right-16 -top-20 h-72 w-72 rounded-full bg-accent/40 blur-3xl" />
              <span className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-accent-soft/10 blur-3xl" />
            </div>

            <div className="relative grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
              {/* Degree */}
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-xl text-ink">
                    <FaGraduationCap aria-hidden="true" />
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-accent-soft">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-accent-soft"
                    />
                    Ongoing
                  </span>
                </div>

                <h3 className="mt-6 text-balance font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.08] tracking-[-0.015em] text-white">
                  {degree}
                </h3>

                <p className="mt-3 text-sm font-medium text-accent-soft sm:text-base">
                  {institution} · {period}
                </p>

                <p className="mt-4 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
                  Coursework in programming, data structures, algorithms, and
                  databases — applied directly in the full-stack applications
                  featured on this site.
                </p>

                <div className="mt-6">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-white/50">
                    Focus areas
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {focusAreas.map((area) => (
                      <li
                        key={area}
                        className="rounded-lg border border-white/12 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/80 transition duration-200 hover:border-accent-soft/50 hover:bg-accent-soft/10 hover:text-white"
                      >
                        {area}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Details */}
              <dl className="grid content-start gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10">
                <div className="flex items-start gap-3 bg-white/[0.04] px-5 py-4">
                  <FiAward
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-accent-soft"
                    size={17}
                  />
                  <div>
                    <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-white/50">
                      CGPA
                    </dt>
                    <dd className="mt-1 font-display text-2xl leading-none text-white">
                      {cgpa}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-white/[0.04] px-5 py-4">
                  <FiCalendar
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-accent-soft"
                    size={17}
                  />
                  <div>
                    <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-white/50">
                      Period
                    </dt>
                    <dd className="mt-1 text-sm font-medium leading-6 text-white/85">
                      {period}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-white/[0.04] px-5 py-4">
                  <FiGlobe
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-accent-soft"
                    size={17}
                  />
                  <div>
                    <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-white/50">
                      Languages
                    </dt>
                    <dd className="mt-1 text-sm font-medium leading-6 text-white/85">
                      {languages}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </article>
        </Reveal>

        <div className="mt-8 flex justify-center">
          <ButtonLink href="/resume" variant="secondary">
            View my resume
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
