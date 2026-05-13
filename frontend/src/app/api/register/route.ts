import { NextResponse, type NextRequest } from "next/server";
import { sendNotificationEmail, upsertContact } from "@/lib/brevo";

interface RegisterPayload {
  name: string;
  email: string;
  group: string;
  track: string;
  message: string;
}

function isValid(body: unknown): body is RegisterPayload {
  if (!body || typeof body !== "object") return false;
  const b = body as Record<string, unknown>;
  return (
    typeof b.name === "string" &&
    b.name.trim().length > 0 &&
    typeof b.email === "string" &&
    /.+@.+\..+/.test(b.email) &&
    typeof b.group === "string" &&
    typeof b.track === "string" &&
    typeof b.message === "string"
  );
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

  try {
    const result = await upsertContact({
      email: json.email,
      name: json.name,
      attributes: {
        FIRSTNAME: json.name,
        GROUP_SIZE: json.group,
        TRACK: json.track,
        MESSAGE: json.message.slice(0, 1000),
        SOURCE: "registration_cta",
      },
    });

    const safeMessage = json.message
      .slice(0, 1000)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\n/g, "<br>");
    await sendNotificationEmail({
      subject: `New Psychedelic Safari enquiry from ${json.name}`,
      replyToEmail: json.email,
      replyToName: json.name,
      htmlContent: `
        <p>New enquiry just landed.</p>
        <p>
          <strong>Name:</strong> ${json.name}<br>
          <strong>Email:</strong> ${json.email}<br>
          <strong>Group size:</strong> ${json.group}<br>
          <strong>Track:</strong> ${json.track}
        </p>
        <p><strong>Message:</strong><br>${safeMessage || "<em>(none)</em>"}</p>
        <hr>
        <p style="color:#666;font-size:12px">Hit Reply to respond directly to ${json.name}.</p>
      `,
    });

    return NextResponse.json({ ok: true, created: result.created });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
