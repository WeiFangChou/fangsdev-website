import nodemailer from "nodemailer";
import {
  budgets, inbox, inquiryText, limits, projectTypes, timelines, turnstileAction,
} from "../../contact/fields";

export const runtime = "nodejs";

const maxBytes = 48 * 1024;
const allowedHosts = new Set(["fangs.dev", "www.fangs.dev"]);
if (process.env.NODE_ENV === "development") {
  allowedHosts.add("localhost");
  allowedHosts.add("127.0.0.1");
}

function error(status: number, code: string) {
  return Response.json({ error: code }, { status });
}

async function readBody(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxBytes) {
      await reader.cancel();
      throw new RangeError();
    }
    chunks.push(value);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8")) as unknown;
}

function parseContact(input: unknown) {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const fields = input as Record<string, unknown>;
  const singleLine = (value: unknown, max: number) =>
    typeof value === "string" && value.length <= max && !/[\r\n\0]/.test(value)
      ? value.trim() : null;
  const name = singleLine(fields.name, limits.name);
  const email = singleLine(fields.email, limits.email);
  const company = singleLine(fields.company ?? "", limits.company);
  const { message, token, projectType, budget, timeline } = fields;
  const allowed = (values: readonly string[], value: unknown): value is string =>
    typeof value === "string" && values.includes(value);

  if (!name || company === null || !email ||
      !/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(email) ||
      typeof message !== "string" || !message.trim() || message.includes("\0") || message.length > limits.message ||
      !allowed(projectTypes, projectType) ||
      (budget !== undefined && !allowed(budgets, budget)) ||
      (timeline !== undefined && !allowed(timelines, timeline)) ||
      typeof token !== "string" || !token.trim() || token.length > 2048) return null;

  return { token, data: { name, email, company, projectType, budget, timeline, message: message.trim() } };
}

export async function POST(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return error(415, "invalid");
  }
  if (Number(request.headers.get("content-length")) > maxBytes) return error(413, "invalid");

  let input: unknown;
  try {
    input = await readBody(request);
  } catch (cause) {
    return error(cause instanceof RangeError ? 413 : 400, "invalid");
  }
  const contact = parseContact(input);
  if (!contact) return error(400, "invalid");

  const host = process.env.ZOHO_SMTP_HOST?.trim();
  const port = Number(process.env.ZOHO_SMTP_PORT);
  const user = process.env.ZOHO_SMTP_USER?.trim();
  const pass = process.env.ZOHO_SMTP_APP_PASSWORD?.trim();
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!host || ![465, 587].includes(port) || !user || !pass || !secret) {
    return error(503, "unavailable");
  }

  try {
    const result = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret, response: contact.token }),
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
    if (!result.ok) return error(503, "unavailable");
    const verification = await result.json();
    if (verification.success !== true || verification.action !== turnstileAction ||
        !allowedHosts.has(verification.hostname)) return error(403, "verification");
  } catch {
    return error(503, "unavailable");
  }

  const { data } = contact;
  try {
    const transport = nodemailer.createTransport({
      host, port, secure: port === 465, requireTLS: port === 587,
      auth: { user, pass },
      connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 15000,
      disableUrlAccess: true, disableFileAccess: true,
    });
    const result = await transport.sendMail({
      from: { name: "Fangs Dev", address: user },
      to: inbox,
      replyTo: { name: data.name, address: data.email },
      subject: `[Fangs Dev] New project inquiry — ${data.projectType}`,
      text: inquiryText(data),
    });
    if (!result.accepted.length) return error(502, "delivery");
    return Response.json({ ok: true });
  } catch {
    // Provider errors may contain addresses and SMTP details.
    return error(502, "delivery");
  }
}
