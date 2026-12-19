import { useState, type FormEvent } from "react";

import { copy } from "@/content/copy";
import { company, WEB3FORMS_ACCESS_KEY, WEB3FORMS_ENDPOINT, type Lang } from "@/content/site";

type Status = "idle" | "sending" | "sent" | "error";

const fieldClass =
  "mt-2 block w-full rounded-md border border-input bg-card px-3 py-2.5 text-base text-foreground";

function readField(data: FormData, name: string): string {
  const value = data.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function isSuccess(result: unknown): boolean {
  return typeof result === "object" && result !== null && "success" in result && result.success === true;
}

/** Sends the message to Web3Forms, which forwards it to the company inbox. */
async function sendMessage(data: FormData): Promise<Status> {
  // Hidden field real visitors never fill in.
  if (data.get("botcheck") !== null) return "sent";
  // Sent as plain form fields so the browser needs no permission round-trip first.
  const body = new FormData();
  body.set("access_key", WEB3FORMS_ACCESS_KEY);
  body.set("from_name", `${company.name} — site web`);
  for (const name of ["subject", "name", "email", "company", "phone", "message"]) {
    const value = readField(data, name);
    if (value !== "") body.set(name, value);
  }
  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: { Accept: "application/json" },
      body,
    });
    const result: unknown = await response.json();
    return response.ok && isSuccess(result) ? "sent" : "error";
  } catch {
    return "error";
  }
}

export function ContactForm({ lang }: { lang: Lang }) {
  const t = copy[lang].contact;
  const [status, setStatus] = useState<Status>("idle");

  async function submit(form: HTMLFormElement) {
    const next = await sendMessage(new FormData(form));
    if (next === "sent") form.reset();
    setStatus(next);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    void submit(form);
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-lg border bg-card p-6 sm:p-8">
      <h2 className="text-2xl font-semibold">{t.formTitle}</h2>
      <p className="mt-2 text-sm text-muted-foreground">{t.formHint}</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          {t.name}
          <input name="name" type="text" required maxLength={100} autoComplete="name" className={fieldClass} />
        </label>
        <label className="block text-sm font-medium">
          {t.company}
          <input name="company" type="text" maxLength={100} autoComplete="organization" className={fieldClass} />
        </label>
        <label className="block text-sm font-medium">
          {t.emailField}
          <input name="email" type="email" required maxLength={255} autoComplete="email" className={fieldClass} />
        </label>
        <label className="block text-sm font-medium">
          {t.phoneField}
          <input name="phone" type="tel" maxLength={30} autoComplete="tel" className={fieldClass} />
        </label>
        <label className="block text-sm font-medium sm:col-span-2">
          {t.subject}
          <select name="subject" className={fieldClass}>
            {t.subjects.map((subject) => (
              <option key={subject}>{subject}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-medium sm:col-span-2">
          {t.message}
          <textarea name="message" required minLength={10} maxLength={2000} rows={6} className={fieldClass} />
        </label>
      </div>
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-strong disabled:opacity-70"
      >
        {status === "sending" ? t.sending : t.submit}
      </button>
      <div aria-live="polite">
        {status === "sent" ? <p className="mt-4 text-sm font-medium">{t.sent}</p> : null}
        {status === "error" ? (
          <p role="alert" className="mt-4 text-sm font-medium text-brand">
            {t.failed}
          </p>
        ) : null}
      </div>
    </form>
  );
}
