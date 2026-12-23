import ProfilePortrait from "./ProfilePortrait";
import Typewriter from "./Typewriter";
import { ButtonLink } from "./ui/Button";
import { buttonArrow, buttonStyles } from "@/app/lib/styles";
import { revealDelay } from "@/app/lib/motion";
import { site } from "@/app/data/site";
import { fullStackProjects, projects } from "@/app/data/projects";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { FiArrowUpRight, FiDownload } from "react-icons/fi";
import TechMarquee from "./TechMarquee";

/** Proof points computed from the project data so they never drift. */
const proofStats = [
  {
    value: String(projects.length).padStart(2, "0"),
    label: "Deployed apps",
  },
  {
    value: String(fullStackProjects.length).padStart(2, "0"),
    label: "Frontend + API pairs",
  },
  {
    value: String(new Set(projects.flatMap((project) => project.tech)).size).padStart(2, "0"),
    label: "Technologies used",
  },
];

const socials = [
  {
    label: "GitHub profile",
    href: site.socials.github,
    Icon: FaGithub,
  },
  {
    label: "LinkedIn profile",
    href: site.socials.linkedin,
    Icon: FaLinkedinIn,
  },
  {
    label: "Chat with me on WhatsApp",
    href: site.socials.whatsapp,
    Icon: FaWhatsapp,
  },
];

const socialClass =
  "flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-ink-soft transition duration-200 ease-out-quint hover:-translate-y-0.5 hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const Banner = () => {
  return (
    <section id="home" className="relative overflow-hidden bg-surface">
      {/* Decorative background: hairline grid, accent dots, orbit rings with a
          rotating accent arc, corner crosshairs, spotlight and paper grain. */}
      <div aria-hidden="true" className="banner-bg">
        <div className="banner-spotlight" />
        <div className="banner-grid-lines" />
        <div className="banner-grid-dots" />
        <div className="banner-orbit banner-orbit-a hidden lg:block" />
        <div className="banner-orbit banner-orbit-b hidden lg:block" />
        <div className="banner-orbit banner-orbit-arc hidden lg:block" />
        <span className="banner-mark banner-mark-a hidden lg:block" />
        <span className="banner-mark banner-mark-b hidden lg:block" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 px-5 pb-16 pt-14 sm:px-8 sm:pb-20 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:px-12 lg:pb-24 lg:pt-24">
        {/* Left Content */}
        <div>
          <div
            className="animate-fade-up mb-8 inline-flex items-center gap-2.5 rounded-full border border-accent/20 bg-accent-soft px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-accent"
            style={revealDelay(0)}
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-accent"
            />
            {site.availability}
          </div>

          <p
            className="eyebrow animate-fade-up mb-5"
            style={revealDelay(60)}
          >
            <Typewriter text="Hello, I'm Asif Ali" delay={120} speed={34} />
          </p>

          <h1 className="text-[clamp(2.9rem,6.2vw,5.5rem)] leading-[0.95] tracking-[-0.03em] text-ink">
            <span className="mask-line" style={revealDelay(120)}>
              <span>I build full-stack</span>
            </span>
            <span className="mask-line" style={revealDelay(200)}>
              <span className="font-display italic text-accent">
                web applications.
              </span>
            </span>
          </h1>

          <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs uppercase tracking-[0.18em] text-muted">
            <Typewriter
              text="Full-Stack Software Engineer"
              delay={780}
              speed={30}
              underline
              className="text-accent-strong"
            />

            <span
              className="animate-fade-in flex items-center gap-4"
              style={revealDelay(1500)}
            >
              <span
                aria-hidden="true"
                className="hidden h-px w-8 bg-line sm:block"
              />
              <span>Dhaka, Bangladesh</span>
            </span>
          </p>

          <p
            className="animate-fade-up mt-6 max-w-xl text-base leading-8 text-muted sm:text-lg"
            style={revealDelay(900)}
          >
            I build web products end to end — the interface, the API, the data
            model, and the deployment — with TypeScript, React, Next.js,
            Express, and MongoDB.
          </p>

          <dl
            className="animate-fade-up mt-8 grid max-w-xl grid-cols-3 divide-x divide-line border-y border-line py-4"
            style={revealDelay(1000)}
          >
            {proofStats.map((stat, index) => (
              <div
                key={stat.label}
                className={index === 0 ? "pr-4" : "px-4"}
              >
                <dd className="font-display text-3xl leading-none tracking-tight text-accent sm:text-4xl">
                  {stat.value}
                </dd>
                <dt className="mt-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-muted sm:text-[11px]">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>

          <div
            className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row"
            style={revealDelay(1100)}
          >
            <ButtonLink href="/projects" size="lg">
              Explore my projects
              <FiArrowUpRight
                aria-hidden="true"
                className={buttonArrow}
                size={20}
              />
            </ButtonLink>

            <a
              href={site.resumePath}
              download={site.resumeFileName}
              className={buttonStyles({ variant: "secondary", size: "lg" })}
            >
              <FiDownload aria-hidden="true" size={18} />
              Download resume
            </a>
          </div>

          <div
            className="animate-fade-up mt-9 flex flex-wrap items-center gap-3"
            style={revealDelay(1300)}
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              Find me on
            </span>
            <span aria-hidden="true" className="h-px w-6 bg-line" />

            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className={socialClass}
              >
                <Icon aria-hidden="true" size={18} />
              </a>
            ))}

            <ButtonLink
              href="/contact"
              variant="ghost"
              size="sm"
              className="ml-1"
            >
              Get in touch
              <FiArrowUpRight
                aria-hidden="true"
                className={buttonArrow}
                size={14}
              />
            </ButtonLink>
          </div>
        </div>

        {/* Right Profile Image */}
        <div className="flex justify-center lg:justify-end">
          <ProfilePortrait animated delay={240} />
        </div>
      </div>

      <div className="relative z-10">
        <TechMarquee />
      </div>
    </section>
  );
};

export default Banner;
