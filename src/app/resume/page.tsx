import type { Metadata } from "next";
import Resume from "@/app/components/Resume";
import { pageMetadata } from "@/app/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Resume",
  description:
    "View or download the resume of Asif Ali, full-stack software engineer working with TypeScript, React, Next.js, Express, and MongoDB.",
  path: "/resume",
});

export default function ResumePage() {
  return <Resume />;
}
