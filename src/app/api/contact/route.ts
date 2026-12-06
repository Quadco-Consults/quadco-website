import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(200),
  email: z.string().trim().email("Invalid email address").max(254),
  inquiryType: z.string().trim().min(1, "Inquiry type is required").max(100),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(5000, "Message must be under 5000 characters"),
  // Honeypot: hidden from humans, bots tend to fill it in.
  website: z.string().max(0).optional().or(z.literal("")),
});

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Sends the inquiry by email via Resend (https://resend.com).
 * Required env vars:
 *   RESEND_API_KEY      – API key from Resend
 *   CONTACT_TO_EMAIL    – inbox that receives inquiries (comma-separate several)
 *   CONTACT_FROM_EMAIL  – verified sender, e.g. "Quadco Website <noreply@yourdomain>"
 */
async function sendInquiryEmail(data: z.infer<typeof contactSchema>) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        "[contact] Email not configured (RESEND_API_KEY / CONTACT_TO_EMAIL / CONTACT_FROM_EMAIL). Submission:",
        data
      );
      return;
    }
    throw new Error("Contact email is not configured");
  }

  const html = `
    <h2>New website inquiry</h2>
    <p><strong>Name / Company:</strong> ${escapeHtml(data.name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
    <p><strong>Inquiry type:</strong> ${escapeHtml(data.inquiryType)}</p>
    <p><strong>Message:</strong></p>
    <p style="white-space:pre-wrap">${escapeHtml(data.message)}</p>
  `;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: to.split(",").map((s) => s.trim()),
      reply_to: data.email,
      subject: `Website inquiry: ${data.inquiryType} – ${data.name}`.slice(0, 200),
      html,
      text: `Name / Company: ${data.name}\nEmail: ${data.email}\nInquiry type: ${data.inquiryType}\n\n${data.message}`,
    }),
  });

  if (!res.ok) {
    throw new Error(`Resend responded ${res.status}: ${await res.text()}`);
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request" },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    // Silently accept honeypot hits so bots don't learn anything.
    if (parsed.error.issues.some((i) => i.path[0] === "website")) {
      return NextResponse.json({ success: true }, { status: 200 });
    }
    return NextResponse.json(
      {
        success: false,
        message: parsed.error.issues[0]?.message ?? "Invalid input",
        errors: parsed.error.issues,
      },
      { status: 400 }
    );
  }

  try {
    await sendInquiryEmail(parsed.data);
    return NextResponse.json(
      { success: true, message: "Inquiry received successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("[contact] Failed to send inquiry:", error);
    return NextResponse.json(
      {
        success: false,
        message:
          "We couldn't send your message right now. Please email or call us directly.",
      },
      { status: 500 }
    );
  }
}
