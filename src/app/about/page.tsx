import type { Metadata } from "next";
import About from "@/app/components/About";
import Education from "@/app/components/Education";
import { pageMetadata } from "@/app/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "About Asif Ali, a full-stack software engineer in Dhaka: how he builds web applications end to end with TypeScript, React, Next.js, Express, and MongoDB, plus his computer science education.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <About />
      <Education />
    </>
  );
}
