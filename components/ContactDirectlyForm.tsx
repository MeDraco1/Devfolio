"use client";

import { useState, type FormEvent } from "react";

type FieldErrors = { name?: string; email?: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactDirectlyForm() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error" | "">("");
  const [isSending, setIsSending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const nextErrors: FieldErrors = {};

    if (!name) nextErrors.name = "Please enter your name.";
    if (!email) nextErrors.email = "Please enter your email address so I can reply.";
    else if (!EMAIL_PATTERN.test(email)) nextErrors.email = "Please enter a valid email address, such as name@example.com.";

    setErrors(nextErrors);
    setMessage("");
    setMessageType("");
    if (Object.keys(nextErrors).length > 0) return;

    setIsSending(true);
    try {
      const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
      if (!accessKey) {
        throw new Error("The contact form is not configured yet. Please contact me through GitHub or X.");
      }

      // Quietly accept honeypot submissions without forwarding them.
      if (String(formData.get("website") ?? "").trim()) {
        setMessage("Thank you for your message. I’ll respond as soon as I can.");
        setMessageType("success");
        form.reset();
        setErrors({});
        return;
      }

      const submission = new FormData();
      submission.append("access_key", accessKey);
      submission.append("subject", `Portfolio contact from ${name}`);
      submission.append("from_name", "Draco Portfolio");
      submission.append("name", name);
      submission.append("email", email);
      submission.append("message", String(formData.get("reason") ?? "").trim() || "No additional details provided.");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: submission,
      });
      const result = await response.json().catch(() => ({})) as { success?: boolean; message?: string };
      if (!response.ok || !result.success) {
        throw new Error(result.message || "I was unable to send your message. Please try again.");
      }

      setMessage("Thank you for your message. I’ll respond as soon as I can.");
      setMessageType("success");
      form.reset();
      setErrors({});
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "I was unable to send your message. Please try again.");
      setMessageType("error");
    } finally {
      setIsSending(false);
    }
  }

  return (
    <form className="direct-form" onSubmit={handleSubmit} noValidate>
      <div className="direct-field">
        <label htmlFor="contact-name">Name <span>Required</span></label>
        <input
          id="contact-name"
          name="name"
          placeholder="Your name"
          type="text"
          autoComplete="name"
          maxLength={120}
          required
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          onChange={() => setErrors((previous) => ({ ...previous, name: undefined }))}
        />
        {errors.name && <p className="field-error" id="contact-name-error">{errors.name}</p>}
      </div>

      <div className="direct-field">
        <label htmlFor="contact-email">Your email <span>Required for a reply</span></label>
        <input
          id="contact-email"
          name="email"
          placeholder="Your email address"
          type="email"
          autoComplete="email"
          inputMode="email"
          maxLength={254}
          required
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
          onChange={() => setErrors((previous) => ({ ...previous, email: undefined }))}
        />
        {errors.email && <p className="field-error" id="contact-email-error">{errors.email}</p>}
      </div>

      <div className="direct-field">
        <label htmlFor="contact-reason">Reason for Contacting <span>Optional</span></label>
        <textarea id="contact-reason" name="reason" rows={5} maxLength={5000} placeholder="Please share a few details about your inquiry." />
      </div>

      <div className="form-trap" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="direct-submit-row">
        <button className="button button-accent direct-submit" type="submit" disabled={isSending}>
          {isSending ? "Sending…" : "Submit"}
        </button>
        <p className="direct-privacy">Your details are used only to respond to your inquiry.</p>
      </div>

      <p className={`direct-feedback${messageType ? ` is-${messageType}` : ""}`} role="status" aria-live="polite">{message}</p>
    </form>
  );
}
