import Image from "next/image";
import { FiDownload, FiEye } from "react-icons/fi";
import { latestProjects } from "@/app/data/projects";
import { resume, resumeLinks } from "@/app/data/resume";
import { site } from "@/app/data/site";
import { ButtonLink } from "./ui/Button";
import PrintResumeButton from "./PrintResumeButton";
import { buttonStyles, sectionPadding } from "@/app/lib/styles";

const phoneDisplay = site.phone.replace(/^(\+880)(\d{4})(\d{4})$/, "$1 $2-$3");

const statClass =
  "rounded-full border border-line bg-surface px-2.5 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.12em] text-muted";

const sectionClass =
  "border-b-[0.6pt] border-line pb-[3.2mm] last:border-b-0 last:pb-0";

const sectionTitleClass =
  "mt-[4.4mm] mb-[2.4mm] text-[9.4pt] leading-[1.1] font-extrabold uppercase tracking-[0.08em] text-ink";

const bulletClass =
  "relative pl-[4.2mm] before:absolute before:left-[0.6mm] before:top-[1.45mm] before:h-[1.5mm] before:w-[1.5mm] before:rounded-full before:bg-ink-soft";

const metaSepClass = "px-[1mm] text-muted/50";

const totalSkills = resume.skills.length;

export default function Resume() {
  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className={`scroll-mt-24 bg-surface print:bg-white print:px-0 print:py-0 ${sectionPadding}`}
    >
      <div className="mx-auto max-w-4xl space-y-8 print:max-w-none print:space-y-0">
        {/* Hero: portrait + intro + resume actions. Hidden in print so the
            printed page starts directly with the resume document. */}
        <div className="relative mx-auto max-w-[210mm] overflow-hidden rounded-3xl border border-line bg-white p-5 shadow-[0_20px_50px_-38px_rgba(20,22,16,0.4)] sm:p-6 print:hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-12 h-44 w-44 rounded-full bg-accent-soft opacity-70 blur-3xl"
          />

          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6">
            <div className="relative mx-auto shrink-0">
              <span
                aria-hidden="true"
                className="absolute inset-0 -z-10 scale-105 rounded-full bg-accent-soft blur-md"
              />
              <div className="h-24 w-24 overflow-hidden rounded-full ring-2 ring-accent-soft ring-offset-2 ring-offset-white sm:h-28 sm:w-28">
                <Image
                  src="/my.png"
                  alt="Portrait of Asif Ali"
                  width={720}
                  height={987}
                  priority
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            <div className="min-w-0 text-center sm:text-left">
              <p className="eyebrow">Resume</p>

              <h1
                id="resume-heading"
                className="mt-2 font-display text-[clamp(1.9rem,3.8vw,2.6rem)] leading-[1.02] tracking-[-0.02em] text-ink"
              >
                My resume
              </h1>

              <p className="mx-auto mt-2.5 max-w-xl text-sm leading-6 text-muted sm:mx-0">
                A concise, one-page summary of my background, education, skills,
                and selected projects. View online or download a PDF.
              </p>

              <ul className="mt-3.5 flex flex-wrap justify-center gap-1.5 sm:justify-start">
                <li className={statClass}>{latestProjects.length} projects</li>
                <li className={statClass}>{totalSkills} skills</li>
                <li className={statClass}>BSc in CSE</li>
              </ul>

              <div className="mt-4 flex flex-col items-center gap-2 sm:flex-row print:hidden">
                <ButtonLink href={site.resumePath} external size="sm">
                  <FiEye aria-hidden="true" size={16} />
                  View resume
                </ButtonLink>

                <a
                  href={site.resumePath}
                  download={site.resumeFileName}
                  className={buttonStyles({ variant: "secondary", size: "sm" })}
                >
                  <FiDownload aria-hidden="true" size={16} />
                  Download resume
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Resume document. Plain divs only: the global print stylesheet hides
            real <header>/<footer> elements. */}
        <div className="resume-sheet relative mx-auto min-h-[297mm] w-full max-w-[210mm] overflow-hidden rounded-3xl border border-line bg-white px-5 pt-8 pb-12 text-ink-soft shadow-[0_24px_60px_-40px_rgba(20,22,16,0.35)] sm:px-[19mm] sm:pt-[12mm] sm:pb-[14mm] print:max-w-none print:rounded-none print:border-0 print:px-[19mm] print:pt-[12mm] print:pb-[14mm] print:shadow-none">
          <div>
            <h2 className="text-center text-[32pt] leading-[1.05] font-extrabold tracking-[0.01em] text-ink uppercase">
              {resume.name}
            </h2>
            <p className="mt-[1.5mm] text-center text-[13.5pt] leading-[1.2] tracking-[0.01em] text-ink-soft">
              {resume.role}
            </p>

            <div className="mt-[4.2mm] flex flex-wrap items-center justify-center gap-x-[7mm] gap-y-[1.6mm] text-[9.2pt] leading-[1.2] text-ink-soft">
              <a
                href={`tel:${site.phone}`}
                className="whitespace-nowrap text-inherit no-underline hover:text-ink"
              >
                {phoneDisplay}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="whitespace-nowrap text-inherit no-underline hover:text-ink"
              >
                {site.email}
              </a>
              <span className="whitespace-nowrap">{site.location}</span>
            </div>

            <div className="mt-[2.8mm] text-center text-[8.2pt] font-semibold tracking-[0.08em] text-muted uppercase">
              {resumeLinks.map((link, index) => (
                <span key={link.label}>
                  {index > 0 ? (
                    <span
                      aria-hidden="true"
                      className="mx-[3mm] inline-block font-normal text-muted/40"
                    >
                      |
                    </span>
                  ) : null}
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink-soft no-underline hover:text-ink hover:underline hover:underline-offset-[0.8mm]"
                  >
                    {link.label}
                  </a>
                </span>
              ))}
            </div>

            <hr className="mt-[4.2mm] border-0 border-t-[0.9pt] border-ink" />
          </div>

          <section className={sectionClass}>
            <h2 className={sectionTitleClass}>Career Objective</h2>
            <p className="text-justify text-[9.4pt] leading-[1.5] text-ink-soft">
              {resume.objective}
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={sectionTitleClass}>Technical Skills</h2>
            <ul className="grid list-none grid-cols-1 gap-x-[7mm] gap-y-[1.25mm] p-0 sm:grid-flow-col sm:grid-cols-3 sm:grid-rows-[repeat(4,auto)]">
              {resume.skills.map((skill) => (
                <li
                  key={skill}
                  className={`${bulletClass} text-[9.4pt] leading-[1.35] text-ink-soft`}
                >
                  {skill}
                </li>
              ))}
            </ul>
            <p className="mt-[2.4mm] text-[9.4pt] text-muted">
              <b className="font-semibold text-ink-soft">
                Additional strengths:
              </b>{" "}
              {resume.strengths.join(" · ")}
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={sectionTitleClass}>Projects</h2>

            {resume.projects.map((project) => (
              <article key={project.name} className="mb-[2.9mm] last:mb-0">
                <p className="text-[8.5pt] leading-[1.4] text-muted">
                  {project.meta.map((item, index) => (
                    <span key={item}>
                      {index > 0 ? (
                        <span aria-hidden="true" className={metaSepClass}>
                          ·
                        </span>
                      ) : null}
                      {item}
                    </span>
                  ))}
                </p>

                <div className="mt-[0.3mm] flex flex-wrap items-baseline justify-between gap-x-[5mm] gap-y-[0.5mm]">
                  <h3 className="text-[10.1pt] leading-[1.3] font-bold text-ink">
                    {project.name}{" "}
                    <span className="font-semibold text-ink-soft">
                      — {project.subtitle}
                    </span>
                  </h3>

                  <div className="flex-none text-[8.2pt] leading-[1.4] tracking-[0.01em] whitespace-nowrap text-muted">
                    {project.links.map((link, index) => (
                      <span key={link.label}>
                        {index > 0 ? (
                          <span
                            aria-hidden="true"
                            className="px-[1.2mm] text-muted/40"
                          >
                            |
                          </span>
                        ) : null}
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="border-b-[0.4pt] border-muted/50 text-muted no-underline hover:border-ink hover:text-ink"
                        >
                          {link.label}
                        </a>
                      </span>
                    ))}
                  </div>
                </div>

                <p className="mt-[1mm] text-[9.4pt] leading-[1.42] text-ink-soft">
                  {project.description}
                </p>

                <ul className="mt-[1.1mm] list-none p-0">
                  {project.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className={`${bulletClass} mb-[0.35mm] text-[9.4pt] leading-[1.4] text-ink-soft last:mb-0`}
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </section>

          <section className={sectionClass}>
            <h2 className={sectionTitleClass}>Education</h2>

            <article>
              <p className="text-[8.5pt] leading-[1.4] text-muted">
                {resume.education.institution}
                <span aria-hidden="true" className={metaSepClass}>
                  |
                </span>
                {resume.education.period}
              </p>
              <h3 className="mt-[0.3mm] text-[10.1pt] leading-[1.3] font-bold text-ink">
                {resume.education.degree}
              </h3>
              <p className="mt-[1mm] text-[9.4pt] leading-[1.42] text-ink-soft">
                <b className="font-bold">CGPA:</b> {resume.education.cgpa}
                <span aria-hidden="true" className="px-[1.4mm] text-muted/50">
                  ·
                </span>
                <b className="font-bold">Languages:</b>{" "}
                {resume.education.languages}
              </p>
            </article>
          </section>

          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[7mm] bg-ink-soft"
          />
        </div>
      </div>

      <PrintResumeButton />
    </section>
  );
}
