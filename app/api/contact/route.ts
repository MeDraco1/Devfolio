import nodemailer from "nodemailer";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY_BYTES = 12_000;

function json(message: string, status: number) {
  return Response.json({ message }, { status });
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) return json("This request could not be verified.", 403);
    } catch {
      return json("This request could not be verified.", 403);
    }
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BODY_BYTES) return json("Your message is too long. Please shorten it and try again.", 413);

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json("Please check the form and try again.", 400);
  }

  if (!body || typeof body !== "object") return json("Please check the form and try again.", 400);
  const fields = body as Record<string, unknown>;
  const name = typeof fields.name === "string" ? fields.name.trim().replace(/[\r\n]+/g, " ").slice(0, 120) : "";
  const email = typeof fields.email === "string" ? fields.email.trim().slice(0, 254) : "";
  const reason = typeof fields.reason === "string" ? fields.reason.trim().slice(0, 5000) : "";
  const website = typeof fields.website === "string" ? fields.website.trim() : "";

  if (website) return json("Thank you for your message. I’ll respond as soon as I can.", 200);
  if (!name) return json("Please enter your name.", 400);
  if (!email || !EMAIL_PATTERN.test(email)) return json("Please enter a valid email address.", 400);

  const smtpUser = process.env.SMTP_USER;
  const smtpPassword = process.env.SMTP_APP_PASSWORD;
  const recipient = process.env.CONTACT_TO_EMAIL;
  if (!smtpUser || !smtpPassword || !recipient) {
    return json("Email delivery is not configured yet. Please contact me through GitHub or X.", 503);
  }

  const message = [
    `Name: ${name}`,
    `Email: ${email}`,
    "",
    "Reason for contacting:",
    reason || "Not provided",
  ].join("\n");

  try {
    const port = Number(process.env.SMTP_PORT ?? 465);
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST ?? "smtp.gmail.com",
      port,
      secure: port === 465,
      auth: { user: smtpUser, pass: smtpPassword.replace(/\s+/g, "") },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 10_000,
    });

    await transporter.sendMail({
      from: { name: "Draco Portfolio", address: smtpUser },
      to: recipient,
      replyTo: email,
      subject: `Portfolio contact from ${name}`,
      text: message,
    });

    return json("Thank you for your message. I’ll respond as soon as I can.", 200);
  } catch {
    return json("I was unable to send your message. Please try again later.", 502);
  }
}
