import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// ponytail: in-memory limit is per server instance, so it's best-effort on serverless.
// Move to a shared store (e.g. Upstash Redis) if spam gets past it.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map();

function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // keep memory bounded
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(req) {
  try {
    const { Name, Email, Message, website } = await req.json();

    // Honeypot: real visitors never see the "website" field, bots fill it in.
    // Pretend it worked so the bot doesn't retry.
    if (website) return NextResponse.json({ success: true });

    const ip =
      req.headers.get("x-nf-client-connection-ip") ||
      req.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
      "unknown";
    if (rateLimited(ip)) {
      return NextResponse.json({ success: false, message: "Too many messages" }, { status: 429 });
    }

    // Public endpoint: validate everything the client sends.
    if (
      typeof Name !== "string" || !Name.trim() || Name.length > 100 ||
      typeof Message !== "string" || !Message.trim() || Message.length > 5000 ||
      (Email && (typeof Email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(Email)))
    ) {
      return NextResponse.json({ success: false, message: "Invalid input" }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Recipient is fixed server-side so the form can't be used to mail anyone else.
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to: process.env.RECEIVER_EMAIL || process.env.EMAIL_USER,
      replyTo: Email || undefined,
      subject: `New message from ${Name.replace(/[\r\n]/g, " ")}`,
      text: `Name: ${Name}\nEmail: ${Email || "-"}\nMessage: ${Message}`,
      html: `
        <h3>New Contact Form Submission</h3>
        <p><b>Name:</b> ${escapeHtml(Name)}</p>
        <p><b>Email:</b> ${escapeHtml(Email || "-")}</p>
        <p><b>Message:</b><br/>${escapeHtml(Message).replace(/\n/g, "<br/>")}</p>
      `,
    });

    return NextResponse.json({ success: true, message: "Email sent successfully" });
  } catch (error) {
    console.error("Email sending error:", error);
    return NextResponse.json({ success: false, message: "Email failed to send" }, { status: 500 });
  }
}
