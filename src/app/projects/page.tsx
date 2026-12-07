import type { Metadata } from "next";
import Projects from "@/app/components/Projects";
import { pageMetadata } from "@/app/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description:
    "Selected projects by Asif Ali: HireLoop, MentorLagbe, BookNook, and Wanderlust full-stack apps, plus Bazar Dor, Bangla News 24, FitLog, and Book Vibe — with live demos, source code, and case studies.",
  path: "/projects",
});

export default function ProjectsPage() {
  return <Projects />;
}
