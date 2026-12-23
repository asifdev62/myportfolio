import type { Metadata } from "next";
import Projects from "@/app/components/Projects";
import { pageMetadata } from "@/app/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description:
    "Full-stack projects by Asif Ali: HireLoop, MentorLagbe, BookNook, and Wanderlust — Next.js frontends with separate Express APIs, authentication, payments, and case studies.",
  path: "/projects",
});

export default function ProjectsPage() {
  return <Projects />;
}
