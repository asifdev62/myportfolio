import { NextResponse } from "next/server";
import { site } from "@/app/data/site";

const RESEND_ENDPOINT = "https://api.resend.com/emails";

/** Minimum gap between submissions from the same address (cold starts reset it). */
const WINDOW_MS = 20_000;
const recentSubmissions = new Map<string, number>();

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  /** Honeypot field: real visitors never fill it. */
  company?: unknown;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isText(value: unknown, min: number, max: number): value is string {
  return (
    typeof value === "string" &&
    value.trim().length >= min &&
    value.trim().length <= max
  );
}

export async function POST(request: Request) {
  let payload: ContactPayload;

  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 },
    );
  }

  // Silently accept honeypot hits so bots do not learn they were filtered.
  if (typeof payload.company === "string" && payload.company.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const { name, email, message } = payload;

  if (
    !isText(name, 2, 80) ||
    !isText(email, 5, 160) ||
    !EMAIL_PATTERN.test(email.trim()) ||
    !isText(message, 10, 5000)
  ) {
    return NextResponse.json(
      { ok: false, error: "Please check the name, email, and message fields." },
      { status: 400 },
    );
  }

  const forwardedFor = request.headers.get("x-forwarded-for") ?? "local";
  const ip = forwardedFor.split(",")[0]?.trim() || "local";
  const now = Date.now();
  const previous = recentSubmissions.get(ip);

  if (previous && now - previous < WINDOW_MS) {
    return NextResponse.json(
      { ok: false, error: "Please wait a moment before sending again." },
      { status: 429 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;

  // Without a key the client falls back to a mailto: hand-off, so the form
  // still works before email delivery is configured.
  if (!apiKey) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        error: "Email delivery is not configured.",
      },
      { status: 503 },
    );
  }

  const to = process.env.CONTACT_TO_EMAIL ?? site.email;
  const from = process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>";

  const safeName = escapeHtml(name.trim());
  const safeEmail = escapeHtml(email.trim());
  const safeMessage = escapeHtml(message.trim()).replace(/\n/g, "<br />");

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email.trim(),
        subject: `Portfolio enquiry from ${name.trim()}`,
        text: `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
        html: `<h2>Portfolio enquiry</h2><p><strong>Name:</strong> ${safeName}</p><p><strong>Email:</strong> ${safeEmail}</p><p><strong>Message:</strong></p><p>${safeMessage}</p>`,
      }),
    });

    if (!response.ok) {
      recentSubmissions.delete(ip);
      return NextResponse.json(
        { ok: false, error: "The message could not be sent right now." },
        { status: 502 },
      );
    }
  } catch {
    recentSubmissions.delete(ip);
    return NextResponse.json(
      { ok: false, error: "The message could not be sent right now." },
      { status: 502 },
    );
  }

  recentSubmissions.set(ip, now);

  return NextResponse.json({ ok: true });
}
