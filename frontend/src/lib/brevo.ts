/* eslint-disable no-console -- server-side logging for observability */

export interface UpsertContactParams {
  email: string;
  name?: string;
  attributes?: Record<string, string | number>;
  listIds?: number[];
}

export interface UpsertContactResult {
  created: boolean;
}

export async function upsertContact(params: UpsertContactParams): Promise<UpsertContactResult> {
  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) throw new Error("BREVO_API_KEY is not configured");

  const listIds = params.listIds ?? [];
  const listIdFromEnv = process.env.BREVO_LIST_ID;
  if (listIds.length === 0 && listIdFromEnv) listIds.push(Number(listIdFromEnv));

  const attributes: Record<string, string | number> = { ...(params.attributes ?? {}) };
  if (params.name && !attributes.FIRSTNAME) attributes.FIRSTNAME = params.name;

  const body = {
    email: params.email.toLowerCase().trim(),
    attributes,
    listIds,
    updateEnabled: true,
  };

  const res = await fetch("https://api.brevo.com/v3/contacts", {
    method: "POST",
    headers: { "api-key": apiKey, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (res.status === 201) {
    console.log("[brevo] contact created:", body.email);
    return { created: true };
  }
  if (res.status === 204) {
    console.log("[brevo] contact updated:", body.email);
    return { created: false };
  }

  const errorText = await res.text();
  throw new Error(`Brevo API error (${res.status}): ${errorText}`);
}
