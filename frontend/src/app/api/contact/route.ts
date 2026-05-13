import { NextResponse, type NextRequest } from "next/server";
import { sendNotificationEmail, upsertContact } from "@/lib/brevo";

type Source = "registration_cta" | "contact_cta";

interface ContactPayload {
  source: Source;
  name: string;
  email: string;
  message: string;
  group?: string;
  track?: string;
}

function isValid(body: unknown): body is ContactPayload {
  if (!body || typeof body !== "object") return false;
  const b = body as Record<string, unknown>;
  return (
    (b.source === "registration_cta" || b.source === "contact_cta") &&
    typeof b.name === "string" &&
    b.name.trim().length > 0 &&
    typeof b.email === "string" &&
    /.+@.+\..+/.test(b.email) &&
    typeof b.message === "string" &&
    (b.group === undefined || typeof b.group === "string") &&
    (b.track === undefined || typeof b.track === "string")
  );
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export async function POST(request: NextRequest) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!isValid(json)) {
    return NextResponse.json({ error: "Missing or invalid fields" }, { status: 400 });
  }

  const sourceLabel = json.source === "registration_cta" ? "Registration form" : "Contact form";

  try {
    const result = await upsertContact({
      email: json.email,
      name: json.name,
      attributes: {
        FIRSTNAME: json.name,
        MESSAGE: json.message.slice(0, 1000),
        SOURCE: json.source,
        ...(json.group ? { GROUP_SIZE: json.group } : {}),
        ...(json.track ? { TRACK: json.track } : {}),
      },
    });

    const safeMessage = escapeHtml(json.message.slice(0, 1000)).replace(/\n/g, "<br>");
    const detailRows = [
      `<strong>Name:</strong> ${escapeHtml(json.name)}`,
      `<strong>Email:</strong> ${escapeHtml(json.email)}`,
      json.group ? `<strong>Group size:</strong> ${escapeHtml(json.group)}` : null,
      json.track ? `<strong>Track:</strong> ${escapeHtml(json.track)}` : null,
      `<strong>Source:</strong> ${sourceLabel}`,
    ]
      .filter(Boolean)
      .join("<br>");

    await sendNotificationEmail({
      subject: `New Psychedelic Safari enquiry from ${json.name}`,
      replyToEmail: json.email,
      replyToName: json.name,
      htmlContent: `
        <p>New enquiry just landed.</p>
        <p>${detailRows}</p>
        <p><strong>Message:</strong><br>${safeMessage || "<em>(none)</em>"}</p>
        <hr>
        <p style="color:#666;font-size:12px">Hit Reply to respond directly to ${escapeHtml(json.name)}.</p>
      `,
    });

    return NextResponse.json({ ok: true, created: result.created });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
