import {
  FiArrowUpRight,
  FiCode,
  FiDownload,
  FiLayers,
  FiMapPin,
  FiServer,
  FiShield,
  FiUser,
} from "react-icons/fi";
import type { IconType } from "react-icons";
import ProfilePortrait from "./ProfilePortrait";
import Reveal from "./Reveal";
import { ButtonLink } from "./ui/Button";
import {
  buttonArrow,
  buttonStyles,
  sectionPadding,
} from "@/app/lib/styles";
import { coreStack, site } from "@/app/data/site";
import { fullStackProjects, projects } from "@/app/data/projects";
import { resume } from "@/app/data/resume";

interface Fact {
  label: string;
  value: string;
  Icon: IconType;
}

const facts: Fact[] = [
  {
    label: "Role",
    value: site.role,
    Icon: FiUser,
  },
  {
    label: "Location",
    value: site.location,
    Icon: FiMapPin,
  },
  {
    label: "Core stack",
    value: coreStack.slice(0, 3).join(", "),
    Icon: FiCode,
  },
  {
    label: "Also working with",
    value: "Node.js, Express, MongoDB, REST APIs",
    Icon: FiLayers,
  },
];

/** Numbers derived from the shared data files so they never drift. */
const snapshot = [
  {
    value: String(projects.length).padStart(2, "0"),
    label: "Deployed apps",
  },
  {
    value: String(fullStackProjects.length).padStart(2, "0"),
    label: "Frontend + API pairs",
  },
  {
    value: String(
      new Set(projects.flatMap((project) => project.tech)).size,
    ).padStart(2, "0"),
    label: "Technologies used",
  },
  {
    value: resume.education.cgpa.split(" ")[0],
    label: "CGPA / 4.00",
  },
];

interface Principle {
  step: string;
  title: string;
  body: string;
  Icon: IconType;
}

const principles: Principle[] = [
  {
    step: "01",
    title: "Own the whole path",
    body: "From the interface to the API, the data model, and the deployment — I build and ship the complete feature, not just one layer of it.",
    Icon: FiLayers,
  },
  {
    step: "02",
    title: "Secure by default",
    body: "Role checks live on the server, API payloads are validated before they reach the database, and payment details stay with Stripe.",
    Icon: FiShield,
  },
  {
    step: "03",
    title: "Built to deploy",
    body: "The frontend and API live in separate repositories, so each can be developed, deployed, and updated on its own schedule.",
    Icon: FiServer,
  },
];

export default function About() {
  return (
    <div>
      {/* Hero: portrait + introduction */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className={`relative scroll-mt-24 overflow-hidden bg-surface ${sectionPadding}`}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="banner-grid-lines opacity-40" />
          <span className="absolute -right-24 -top-24 h-[30rem] w-[30rem] rounded-full bg-accent-soft/60 blur-3xl" />
          <span className="absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-surface-alt blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl">
          <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            {/* Profile photo */}
            <div className="mx-auto w-full max-w-md">
              <Reveal className="flex justify-center">
                <ProfilePortrait animated delay={80} />
              </Reveal>
            </div>

            {/* Introduction */}
            <div>
              <Reveal delay={100}>
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="h-px w-8 bg-accent/40" />
                  <p className="eyebrow">About me</p>
                </div>

                <h1
                  id="about-heading"
                  className="mt-5 text-balance font-display text-[clamp(2.4rem,4.8vw,3.75rem)] leading-[1.0] tracking-[-0.025em] text-ink"
                >
                  Building full-stack apps,{" "}
                  <span className="italic text-accent">end to end</span>
                </h1>

                <div className="mt-6">
                  <p className="text-pretty text-lg leading-9 text-ink-soft sm:text-xl">
                    I&apos;m Asif Ali, a full-stack software engineer based in
                    Dhaka. I build web applications end to end — the interface,
                    the API, the data model, and the deployment.
                  </p>

                  <div className="mt-5 space-y-5 text-base leading-8 text-muted sm:text-lg">
                    <p>
                      Across four deployed full-stack projects I have worked
                      with TypeScript, React, and Next.js on the frontend and
                      Node.js, Express, and MongoDB behind them. I care about
                      type-safe code, server-side authorization, and interfaces
                      that stay fast and usable on a phone.
                    </p>
                    <p>
                      My recent work focuses on what makes an application
                      production-ready: role-based access, Stripe subscriptions,
                      JWT and session handling, and keeping the frontend and API
                      independently deployable.
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <ButtonLink href="/projects">
                    View my projects
                    <FiArrowUpRight
                      aria-hidden="true"
                      className={buttonArrow}
                      size={18}
                    />
                  </ButtonLink>

                  <a
                    href={site.resumePath}
                    download={site.resumeFileName}
                    className={buttonStyles({ variant: "secondary" })}
                  >
                    <FiDownload aria-hidden="true" size={17} />
                    Download resume
                  </a>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent-soft px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-accent">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-accent"
                    />
                    {site.availability}
                  </span>
                  <span className="text-sm text-muted">
                    Based in {site.location} · Remote friendly
                  </span>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Snapshot + at a glance */}
      <section
        aria-labelledby="glance-heading"
        className={`border-y border-line bg-white ${sectionPadding}`}
      >
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="h-px w-8 bg-accent/40" />
                  <p className="eyebrow">At a glance</p>
                </div>
                <h2
                  id="glance-heading"
                  className="mt-4 font-display text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.04] tracking-[-0.02em] text-ink"
                >
                  The short <span className="italic text-accent">version</span>
                </h2>
              </div>
              <p className="max-w-md text-base leading-8 text-muted">
                A quick snapshot of what I build, where I am based, and the
                stack I reach for first.
              </p>
            </div>
          </Reveal>

          {/* Snapshot numbers */}
          <Reveal delay={80}>
            <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
              {snapshot.map((stat) => (
                <div key={stat.label} className="bg-surface px-5 py-5 sm:px-6">
                  <dd className="font-display text-4xl leading-none tracking-tight text-accent">
                    {stat.value}
                  </dd>
                  <dt className="mt-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Fact cards */}
          <Reveal
            as="dl"
            group
            className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {facts.map(({ label, value, Icon }) => (
              <div
                key={label}
                className="group relative h-full overflow-hidden rounded-2xl border border-line bg-surface p-6 transition duration-[400ms] ease-out-quint hover:-translate-y-1 hover:border-accent/30 hover:bg-white hover:shadow-[0_24px_50px_-32px_rgba(20,22,16,0.35)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-accent transition-transform duration-300 ease-out-quint group-hover:scale-x-100"
                />

                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-xl text-accent transition duration-300 ease-out-quint group-hover:bg-accent group-hover:text-white">
                  <Icon aria-hidden="true" />
                </span>
                <dt className="mt-4 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                  {label}
                </dt>
                <dd className="mt-1.5 text-base font-semibold leading-6 text-ink">
                  {value}
                </dd>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Principles */}
      <section
        aria-labelledby="principles-heading"
        className={`bg-surface ${sectionPadding}`}
      >
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="h-px w-8 bg-accent/40" />
                  <p className="eyebrow">How I work</p>
                </div>
                <h2
                  id="principles-heading"
                  className="mt-4 font-display text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.04] tracking-[-0.02em] text-ink"
                >
                  Principles I <span className="italic text-accent">build by</span>
                </h2>
              </div>
              <p className="max-w-md text-base leading-8 text-muted">
                Three habits that shape every project on this site — and the
                decisions behind them.
              </p>
            </div>
          </Reveal>

          <Reveal group className="mt-10 grid gap-4 md:grid-cols-3">
            {principles.map(({ step, title, body, Icon }) => (
              <article
                key={step}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white p-6 transition duration-[400ms] ease-out-quint hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_24px_50px_-32px_rgba(20,22,16,0.35)] sm:p-7"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-8 -top-8 font-display text-[6.5rem] leading-none text-accent/[0.07] transition-colors duration-300 group-hover:text-accent/15"
                >
                  {step}
                </span>

                <span className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-xl text-accent transition duration-300 ease-out-quint group-hover:bg-accent group-hover:text-white">
                  <Icon aria-hidden="true" />
                </span>

                <p className="relative mt-5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                  {step}
                </p>
                <h3 className="relative mt-1.5 text-lg font-semibold tracking-tight text-ink sm:text-xl">
                  {title}
                </h3>
                <p className="relative mt-2.5 text-sm leading-7 text-muted">
                  {body}
                </p>
              </article>
            ))}
          </Reveal>
        </div>
      </section>
    </div>
  );
}
