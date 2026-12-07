"use client";

import { useId, useState } from "react";
import type { FormEvent } from "react";
import type { IconType } from "react-icons";
import { FiArrowUpRight, FiMail, FiMapPin, FiPhone, FiSend } from "react-icons/fi";
import { FaGithub, FaWhatsapp } from "react-icons/fa";
import { GrLinkedinOption } from "react-icons/gr";
import Reveal from "./Reveal";
import { Button, ButtonLink } from "./ui/Button";
import { sectionPadding } from "@/app/lib/styles";
import { site } from "@/app/data/site";

const CONTACT_EMAIL = site.email;
const CONTACT_PHONE = site.phoneDisplay;

const channels = [
  {
    label: "Email",
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
    Icon: FiMail,
  },
  {
    label: "Phone",
    value: CONTACT_PHONE,
    href: `tel:${CONTACT_PHONE}`,
    Icon: FiPhone,
  },
  {
    label: "Location",
    value: "Mirpur, Dhaka, Bangladesh",
    href: null,
    Icon: FiMapPin,
  },
];

interface SocialLink {
  label: string;
  href: string;
  Icon: IconType;
  ariaLabel?: string;
  title?: string;
}

const socials: SocialLink[] = [
  {
    label: "LinkedIn",
    href: site.socials.linkedin,
    Icon: GrLinkedinOption,
  },
  {
    label: "GitHub",
    href: site.socials.github,
    Icon: FaGithub,
  },
  {
    label: "WhatsApp",
    ariaLabel: "Chat with me on WhatsApp",
    title: "Chat with me on WhatsApp",
    href: site.socials.whatsapp,
    Icon: FaWhatsapp,
  },
];

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type StatusTone = "success" | "info" | "error";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const statusToneClass: Record<StatusTone, string> = {
  success: "border-accent/30 bg-accent-soft text-ink-soft",
  info: "border-line bg-white text-ink-soft",
  error: "border-red-300 bg-red-50 text-red-700",
};

export default function Contact() {
  const nameId = useId();
  const emailId = useId();
  const messageId = useId();
  const companyId = useId();

  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [company, setCompany] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<{
    message: string;
    tone: StatusTone;
  } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function update(field: keyof typeof values, value: string) {
    setValues((previous) => ({ ...previous, [field]: value }));
  }

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (!values.name.trim()) next.name = "Please enter your full name.";
    if (!values.email.trim()) {
      next.email = "Please enter your email address.";
    } else if (!EMAIL_PATTERN.test(values.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!values.message.trim()) next.message = "Please enter a message.";
    return next;
  }

  /** Opens the visitor's mail client with the message ready to send. */
  function openMailto() {
    const subject = encodeURIComponent(`Portfolio enquiry from ${values.name}`);
    const body = encodeURIComponent(
      `Name: ${values.name}\nEmail: ${values.email}\n\n${values.message}`,
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus(null);
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, company }),
      });

      const result = (await response.json().catch(() => null)) as
        | { ok?: boolean; configured?: boolean; error?: string }
        | null;

      if (response.ok && result?.ok) {
        setValues({ name: "", email: "", message: "" });
        setStatus({
          message:
            "Message sent. Thanks for reaching out — I usually reply within a day.",
          tone: "success",
        });
        return;
      }

      if (result?.configured === false) {
        openMailto();
        setStatus({
          message:
            "Your email app should now open with the message ready to send. If it doesn't, please email me directly.",
          tone: "info",
        });
        return;
      }

      setStatus({
        message:
          result?.error ??
          "The message could not be sent. Please email me directly instead.",
        tone: "error",
      });
    } catch {
      openMailto();
      setStatus({
        message:
          "I couldn't reach the server, so your email app should open instead. If it doesn't, please email me directly.",
        tone: "info",
      });
    } finally {
      setSubmitting(false);
    }
  }

  const inputBase =
    "w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/60 transition focus:outline-none focus:ring-2";

  function inputState(hasError?: string) {
    return hasError
      ? "border-red-400 focus:border-red-500 focus:ring-red-500/30"
      : "border-line focus:border-accent focus:ring-accent/25";
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className={`scroll-mt-24 bg-white ${sectionPadding}`}
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Left: invitation and contact details */}
        <Reveal>
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-accent/40" />
            <p className="eyebrow">Contact</p>
          </div>

          <h1
            id="contact-heading"
            className="mt-5 text-balance font-display text-[clamp(2.2rem,4.5vw,3.5rem)] leading-[1.02] tracking-[-0.02em] text-ink"
          >
            Let&apos;s work together
          </h1>

          <p className="mt-4 max-w-xl text-pretty text-base leading-8 text-muted sm:text-lg">
            Have a project in mind, or want to talk about a development
            opportunity? Send me a message and I&apos;ll get back to you.
          </p>

          <ul className="mt-8 space-y-4">
            {channels.map(({ label, value, href, Icon }) => (
              <li key={label}>
                {href ? (
                  <a
                    href={href}
                    className="group flex items-center gap-4 rounded-2xl border border-line bg-surface p-5 transition duration-[400ms] ease-out-quint hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-[0_24px_50px_-32px_rgba(20,22,16,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-xl text-accent transition-transform duration-300 ease-out-quint group-hover:-translate-y-0.5">
                      <Icon aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-muted">
                        {label}
                      </span>
                      <span className="mt-1 block text-sm font-semibold text-ink">
                        {value}
                      </span>
                    </span>

                    <span className="ml-auto flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-white text-ink-soft transition duration-200 ease-out-quint group-hover:border-accent group-hover:text-accent">
                      <FiArrowUpRight
                        aria-hidden="true"
                        size={15}
                        className="transition-transform duration-200 ease-out-quint group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </span>
                  </a>
                ) : (
                  <div className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-xl text-accent">
                      <Icon aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-muted">
                        {label}
                      </span>
                      <span className="mt-1 block text-sm font-semibold text-ink">
                        {value}
                      </span>
                    </span>
                  </div>
                )}
              </li>
            ))}
          </ul>

          <div className="mt-6">
            <ButtonLink
              href={site.socials.whatsapp}
              external
              className="w-full sm:w-auto"
            >
              <FaWhatsapp aria-hidden="true" size={18} />
              Message me on WhatsApp
            </ButtonLink>
            <p className="mt-2 text-xs leading-5 text-muted">
              Fastest way to reach me — usually replies the same day.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-muted">
              Find me on
            </span>

            {socials.map(({ label, href, Icon, ariaLabel, title }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={ariaLabel ?? label}
                title={title}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-white text-lg text-ink-soft transition duration-200 ease-out-quint hover:-translate-y-0.5 hover:border-accent hover:bg-accent-soft hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <Icon aria-hidden="true" />
              </a>
            ))}
          </div>

          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent-soft px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-accent">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-accent"
            />
            {site.availability}
          </p>
        </Reveal>

        {/* Right: contact form */}
        <Reveal delay={120}>
          <form
            onSubmit={handleSubmit}
            noValidate
            aria-labelledby="contact-form-heading"
            className="relative overflow-hidden rounded-3xl border border-line bg-surface p-6 shadow-[0_24px_60px_-40px_rgba(20,22,16,0.35)] sm:p-8"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-0.5 bg-accent/70"
            />

            <div className="mb-6">
              <p className="eyebrow">Message</p>
              <h2
                id="contact-form-heading"
                className="mt-2 font-display text-2xl leading-tight tracking-[-0.01em] text-ink sm:text-3xl"
              >
                Send a message
              </h2>
              <p className="mt-1.5 text-sm leading-6 text-muted">
                Share a few details and I&apos;ll get back to you by email.
              </p>
            </div>

            <div className="space-y-5">
              {/* Honeypot: hidden from people and assistive tech, filled by bots. */}
              <div className="absolute -left-[9999px] top-0 h-px w-px overflow-hidden">
                <label htmlFor={companyId}>Company</label>
                <input
                  id={companyId}
                  name="company"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={company}
                  onChange={(event) => setCompany(event.target.value)}
                />
              </div>

              <div>
                <label
                  htmlFor={nameId}
                  className="mb-2 block text-sm font-semibold text-ink-soft"
                >
                  Full name
                </label>
                <input
                  id={nameId}
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  onChange={(event) => update("name", event.target.value)}
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={errors.name ? `${nameId}-error` : undefined}
                  className={`${inputBase} ${inputState(errors.name)}`}
                  placeholder="Your name"
                />
                {errors.name ? (
                  <p
                    id={`${nameId}-error`}
                    className="mt-2 text-sm font-medium text-red-600"
                  >
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor={emailId}
                  className="mb-2 block text-sm font-semibold text-ink-soft"
                >
                  Email address
                </label>
                <input
                  id={emailId}
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={(event) => update("email", event.target.value)}
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={
                    errors.email ? `${emailId}-error` : undefined
                  }
                  className={`${inputBase} ${inputState(errors.email)}`}
                  placeholder="you@example.com"
                />
                {errors.email ? (
                  <p
                    id={`${emailId}-error`}
                    className="mt-2 text-sm font-medium text-red-600"
                  >
                    {errors.email}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor={messageId}
                  className="mb-2 block text-sm font-semibold text-ink-soft"
                >
                  Message
                </label>
                <textarea
                  id={messageId}
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={(event) => update("message", event.target.value)}
                  aria-invalid={errors.message ? true : undefined}
                  aria-describedby={
                    errors.message ? `${messageId}-error` : undefined
                  }
                  className={`${inputBase} resize-y ${inputState(
                    errors.message,
                  )}`}
                  placeholder="Tell me about your project or question"
                />
                {errors.message ? (
                  <p
                    id={`${messageId}-error`}
                    className="mt-2 text-sm font-medium text-red-600"
                  >
                    {errors.message}
                  </p>
                ) : null}
              </div>
            </div>

            <Button
              type="submit"
              className="mt-6 w-full sm:w-auto"
              disabled={submitting}
            >
              <FiSend aria-hidden="true" size={18} />
              {submitting ? "Sending…" : "Submit message"}
            </Button>

            {status ? (
              <p
                role="status"
                className={`mt-4 rounded-xl border p-4 text-sm leading-6 ${statusToneClass[status.tone]}`}
              >
                {status.message}
              </p>
            ) : null}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
