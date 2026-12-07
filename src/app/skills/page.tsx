import type { Metadata } from "next";
import Skills from "@/app/components/Skills";
import { pageMetadata } from "@/app/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Skills",
  description:
    "The technical skills of Asif Ali across frontend development, backend APIs, authentication, and the tools used to ship full-stack applications.",
  path: "/skills",
});

export default function SkillsPage() {
  return <Skills />;
}
