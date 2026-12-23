import {
  ArrowUpRight,
  Braces,
  Check,
  Server,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import PageHeader from "./PageHeader";
import Reveal from "./Reveal";
import { ButtonLink } from "./ui/Button";
import { buttonArrow, sectionPadding } from "@/app/lib/styles";
import { coreStack } from "@/app/data/site";

interface SkillCategory {
  title: string;
  description: string;
  Icon: LucideIcon;
  skills: string[];
}

/**
 * Skills are grouped from the stack actually used across the projects in
 * `src/app/data/projects.ts` — update both together.
 */
const categories: SkillCategory[] = [
  {
    title: "Frontend Development",
    description:
      "Responsive interfaces, component structure, and the details that make them feel right.",
    Icon: Braces,
    skills: [
      "React.js",
      "Next.js App Router",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "HTML & CSS",
      "Responsive UI",
    ],
  },
  {
    title: "Backend & APIs",
    description:
      "Server-side logic, data storage, and the APIs that connect the product.",
    Icon: Server,
    skills: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "API Integration",
      "Stripe",
      "Zod",
    ],
  },
  {
    title: "Auth & Data",
    description:
      "Account flows, protected routes, and server-side authorization across the stack.",
    Icon: ShieldCheck,
    skills: [
      "JWT Authentication",
      "Better Auth",
      "Next.js Proxy",
      "Protected Routes",
      "Role-based Access Control",
      "Server-side Session Verification",
      "JWKS Token Verification",
    ],
  },
  {
    title: "Tools & Libraries",
    description:
      "Everyday tools and the supporting libraries used across the projects.",
    Icon: Wrench,
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Vercel",
      "REST API Integration",
      "jose",
      "npm",
    ],
  },
];

const totalSkills = categories.reduce(
  (total, category) => total + category.skills.length,
  0,
);

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className={`scroll-mt-24 bg-surface ${sectionPadding}`}
    >
      <div className="mx-auto max-w-7xl">
        <PageHeader
          id="skills-heading"
          eyebrow="Skills"
          title={
            <>
              Tools I <span className="italic text-accent">work</span> with
            </>
          }
          description="The technologies I use to design, build, and ship full-stack web applications. The primary stack comes first; the rest is working knowledge."
          meta={[
            `${String(coreStack.length).padStart(2, "0")} core`,
            `${String(categories.length).padStart(2, "0")} categories`,
            `${String(totalSkills).padStart(2, "0")} skills`,
          ]}
        />

        <Reveal delay={80}>
          <div className="flex flex-col gap-5 border-y border-line py-7 lg:flex-row lg:items-center lg:gap-12">
            <p className="flex shrink-0 items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-accent"
              />
              Primary stack
            </p>

            <ul className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {coreStack.map((skill, index) => (
                <li key={skill} className="flex items-center gap-4">
                  {index > 0 ? (
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 rotate-45 bg-accent/50"
                    />
                  ) : null}
                  <span className="font-display text-[clamp(1.35rem,2.2vw,1.85rem)] leading-none tracking-tight text-ink">
                    {skill}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="mt-4 border-b border-line">
          {categories.map(({ title, description, Icon, skills }, index) => (
            <Reveal key={title} delay={index * 60}>
              <article className="group grid gap-7 border-t border-line py-10 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] md:gap-12 lg:gap-16">
                <div className="flex gap-5">
                  <span
                    aria-hidden="true"
                    className="font-display text-2xl leading-none tracking-tight text-accent/35 transition-colors duration-300 group-hover:text-accent"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div>
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent ring-1 ring-inset ring-accent/10 transition duration-300 ease-out-quint group-hover:bg-accent group-hover:text-white group-hover:ring-accent">
                        <Icon
                          aria-hidden="true"
                          size={16}
                          strokeWidth={1.75}
                        />
                      </span>
                      <h2 className="font-display text-[1.7rem] leading-none tracking-tight text-ink sm:text-3xl">
                        {title}
                      </h2>
                    </div>

                    <p className="mt-3 max-w-md text-sm leading-7 text-muted">
                      {description}
                    </p>

                    <p className="mt-4 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-muted/80">
                      {String(skills.length).padStart(2, "0")} skills
                    </p>
                  </div>
                </div>

                <ul className="grid content-start gap-x-8 gap-y-2.5 sm:grid-cols-2 md:pt-1.5">
                  {skills.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-start gap-2.5 text-sm leading-6 text-ink-soft transition-colors duration-200 hover:text-ink"
                    >
                      <Check
                        aria-hidden="true"
                        size={14}
                        strokeWidth={2}
                        className="mt-1 shrink-0 text-accent"
                      />
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <ButtonLink href="/projects" variant="secondary">
            See these skills in my projects
            <ArrowUpRight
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
