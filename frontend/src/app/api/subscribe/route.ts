import { NextResponse, type NextRequest } from "next/server";
import { upsertContact } from "@/lib/brevo";

type Source = "footer" | "field_notes_signup" | "field_note_article";

interface SubscribePayload {
  source: Source;
  email: string;
}

function isValid(body: unknown): body is SubscribePayload {
  if (!body || typeof body !== "object") return false;
  const b = body as Record<string, unknown>;
  return (
    (b.source === "footer" ||
      b.source === "field_notes_signup" ||
      b.source === "field_note_article") &&
    typeof b.email === "string" &&
    /.+@.+\..+/.test(b.email)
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
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }

  try {
    const result = await upsertContact({
      email: json.email,
      attributes: { SOURCE: json.source },
    });
    return NextResponse.json({ ok: true, created: result.created });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
