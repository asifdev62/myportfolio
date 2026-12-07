/**
 * Single source for identity, contact details, and the canonical site URL.
 *
 * `NEXT_PUBLIC_SITE_URL` wins when it is set (custom domain). On Vercel,
 * `VERCEL_PROJECT_PRODUCTION_URL` is injected automatically, so deployments
 * get a correct canonical URL without extra configuration. Local development
 * falls back to localhost.
 */
const configuredUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const SITE_URL = configuredUrl.replace(/\/$/, "");

export const site = {
  name: "Asif Ali",
  role: "Full-Stack Software Engineer",
  focus: "TypeScript, React, Next.js & Node.js",
  email: "asif62n@gmail.com",
  phone: "+8801823059188",
  phoneDisplay: "01823059188",
  location: "Mirpur, Dhaka, Bangladesh",
  availability: "Open to junior full-stack roles",
  resumePath: "/resume.pdf?v=4",
  resumeFileName: "Asif-Ali-Resume.pdf",
  socials: {
    github: "https://github.com/asifdev62",
    linkedin: "https://www.linkedin.com/in/asifali62",
    whatsapp: "https://wa.me/8801823059188",
  },
} as const;

/**
 * The stack the projects in `projects.ts` actually rely on, ordered by
 * confidence. Used by the skills page and the résumé summary.
 */
export const coreStack = [
  "TypeScript",
  "React.js",
  "Next.js",
  "Node.js",
  "Express.js",
  "MongoDB",
] as const;
