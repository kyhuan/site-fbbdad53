// The contact form. Posts to the site's own Worker (POST /api/_site/contact),
// which stores the message in D1; the status line says whether it was stored.
"use client";

import { useState, type FormEvent } from "react";
import type { UiStrings } from "../../lib/ui-strings";

type Status = { kind: "idle" | "sending" | "ok" | "bad"; text: string };

export default function ContactForm({ strings: t }: { strings: UiStrings }) {
  const [status, setStatus] = useState<Status>({ kind: "idle", text: t.formStatusIdle });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!email || !message) {
      setStatus({ kind: "bad", text: t.formStatusInvalid });
      return;
    }
    setStatus({ kind: "sending", text: t.formSending });
    try {
      const res = await fetch("/api/_site/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, message }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus({ kind: "ok", text: t.formStatusOk });
      form.reset();
    } catch {
      setStatus({ kind: "bad", text: t.formStatusError });
    }
  }

  const statusClass = status.kind === "ok" ? "ok" : status.kind === "bad" ? "bad" : "";

  return (
    <form className="contact-form" data-shipsite-contact onSubmit={onSubmit} aria-busy={status.kind === "sending"}>
      <label>
        {t.formEmailLabel}
        <input type="email" name="email" required autoComplete="email" />
      </label>
      <label>
        {t.formMessageLabel}
        <textarea name="message" required maxLength={5000} />
      </label>
      <div>
        <button type="submit" className="btn-primary">
          {t.formSubmit}
        </button>
      </div>
      <p className={`contact-status ${statusClass}`} data-shipsite-status role="status" aria-live="polite">
        {status.text}
      </p>
    </form>
  );
}
