import type { Metadata } from "next";
import Contact from "@/app/components/Contact";
import { pageMetadata } from "@/app/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact Asif Ali, full-stack software engineer, by email, phone, or WhatsApp, or connect on LinkedIn and GitHub.",
  path: "/contact",
});

export default function ContactPage() {
  return <Contact />;
}
