import assert from "node:assert/strict";
import { beforeEach, test, type TestContext } from "node:test";
import nodemailer, { type SendMailOptions } from "nodemailer";
import type { Options } from "nodemailer/lib/smtp-transport";
import { POST } from "../app/api/contact/route";

const fields = {
  name: "A. Example", email: "visitor@example.org", projectType: "Website",
  message: "First line\nSecond line", token: "mock-token",
};
const valid = { success: true, action: "contact", hostname: "fangs.dev" };
const env = {
  ZOHO_SMTP_HOST: "smtp.example.invalid", ZOHO_SMTP_PORT: "465",
  ZOHO_SMTP_USER: "studio@example.org", ZOHO_SMTP_APP_PASSWORD: "test-password",
  TURNSTILE_SECRET_KEY: "test-only",
};

beforeEach(() => { Object.assign(process.env, env); });

function post(payload: unknown, type = "application/json") {
  return POST(new Request("https://fangs.dev/api/contact", {
    method: "POST", headers: { "Content-Type": type },
    body: typeof payload === "string" ? payload : JSON.stringify(payload),
  }));
}

function providers(t: TestContext, result: object = valid, accepted: string[] = ["fang@fangs.dev"]) {
  const verify = t.mock.method(globalThis, "fetch", async () => Response.json(result));
  const sendMail = t.mock.fn(async (message: SendMailOptions) => ({ accepted, message }));
  const connect = t.mock.method(nodemailer, "createTransport", () => ({ sendMail }));
  return { verify, connect, sendMail };
}

test("only the fixed owner receives the inquiry and the visitor is the reply address", async t => {
  const { verify, connect, sendMail } = providers(t);
  const response = await post({ ...fields, to: "ignored@example.org", from: "ignored@example.org" });
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true });
  const [url, init] = verify.mock.calls[0].arguments;
  assert.equal(url, "https://challenges.cloudflare.com/turnstile/v0/siteverify");
  assert.ok(init?.body instanceof URLSearchParams);
  assert.equal(init.body.get("secret"), env.TURNSTILE_SECRET_KEY);
  assert.equal(init.body.get("response"), fields.token);
  const smtp = connect.mock.calls[0].arguments[0] as Options;
  assert.equal(smtp.secure, true);
  assert.equal(smtp.port, 465);
  assert.deepEqual(smtp.auth, { user: env.ZOHO_SMTP_USER, pass: env.ZOHO_SMTP_APP_PASSWORD });
  assert.equal(sendMail.mock.callCount(), 1);
  const mail = sendMail.mock.calls[0].arguments[0];
  assert.equal(mail.to, "fang@fangs.dev");
  assert.deepEqual(mail.from, { name: "Fangs Dev", address: env.ZOHO_SMTP_USER });
  assert.deepEqual(mail.replyTo, { name: fields.name, address: fields.email });
  assert.ok(typeof mail.text === "string");
  assert.ok(mail.text.includes(fields.message));
  assert.ok(!mail.text.includes(fields.token));
});

test("the wizard sends budget and launch preference over required STARTTLS", async t => {
  process.env.ZOHO_SMTP_PORT = "587";
  const { connect, sendMail } = providers(t, { ...valid, hostname: "www.fangs.dev" });
  const response = await post({ ...fields, company: "Studio", budget: "Under $5,000", timeline: "Not sure yet" });
  assert.equal(response.status, 200);
  const smtp = connect.mock.calls[0].arguments[0] as Options;
  assert.equal(smtp.secure, false);
  assert.equal(smtp.requireTLS, true);
  const text = sendMail.mock.calls[0].arguments[0].text;
  assert.ok(typeof text === "string");
  assert.match(text, /Company: Studio/);
  assert.match(text, /Under \$5,000/);
  assert.match(text, /Target launch: Not sure yet/);
});

test("invalid input, headers and oversized bodies are rejected before external calls", async t => {
  const { verify, connect } = providers(t);
  for (const patch of [
    { token: "" }, { token: "a".repeat(2049) }, { email: "a@example.org,b@example.org" },
    { name: "Test\r\nBcc: b@example.org" }, { projectType: "unknown" }, { message: " " },
    { budget: 5 }, { message: "x".repeat(5001) }, { company: [] },
  ]) assert.equal((await post({ ...fields, ...patch })).status, 400);
  assert.equal((await post("{")).status, 400);
  assert.equal((await post(fields, "text/plain")).status, 415);
  assert.equal((await post("x".repeat(50000))).status, 413);
  assert.equal(verify.mock.callCount(), 0);
  assert.equal(connect.mock.callCount(), 0);
});

test("missing secrets and unsupported ports fail closed", async t => {
  const { verify, connect } = providers(t);
  for (const key of Object.keys(env)) {
    Object.assign(process.env, env, { [key]: "" });
    assert.equal((await post(fields)).status, 503);
  }
  Object.assign(process.env, env, { ZOHO_SMTP_PORT: "25" });
  assert.equal((await post(fields)).status, 503);
  assert.equal(verify.mock.callCount(), 0);
  assert.equal(connect.mock.callCount(), 0);
});

for (const [label, result] of [
  ["expired or duplicate token", { success: false, "error-codes": ["timeout-or-duplicate"] }],
  ["wrong hostname", { ...valid, hostname: "another.example" }],
  ["wrong action", { ...valid, action: "login" }],
] as const) {
  test(`Turnstile blocks ${label}`, async t => {
    const { connect } = providers(t, result);
    assert.equal((await post(fields)).status, 403);
    assert.equal(connect.mock.callCount(), 0);
  });
}

test("verification outage does not send mail", async t => {
  const { verify, connect } = providers(t);
  verify.mock.mockImplementation(() => { throw new Error("offline"); });
  assert.equal((await post(fields)).status, 503);
  assert.equal(connect.mock.callCount(), 0);
});

test("SMTP rejection and connection errors return a safe failure", async t => {
  const { connect } = providers(t, valid, []);
  assert.equal((await post(fields)).status, 502);
  connect.mock.mockImplementation(() => { throw new Error(env.ZOHO_SMTP_APP_PASSWORD); });
  const response = await post(fields);
  assert.equal(response.status, 502);
  assert.deepEqual(await response.json(), { error: "delivery" });
});
