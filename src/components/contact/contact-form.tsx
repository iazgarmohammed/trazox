"use client";

import { useId, useState, type FormEvent } from "react";
import { AlertCircle, Check, Copy, Mail, Pencil } from "lucide-react";
import { Button, buttonStyles } from "@/components/ui/button";
import { enquiryCategories } from "@/content/contact";

const MAX_MESSAGE = 1000;
// Some email apps and browsers cut off very long mailto links.
const MAX_MAILTO_LENGTH = 1900;

type Field = "name" | "subject" | "message";
type Errors = Partial<Record<Field, string>>;
type Draft = { href: string; subject: string; body: string };

const inputClass =
  "w-full rounded-lg border bg-surface px-4 text-base placeholder:text-muted aria-invalid:border-amber-500";

export function ContactForm({ email }: { email: string }) {
  const baseId = useId();
  const ids = {
    category: `${baseId}-category`,
    name: `${baseId}-name`,
    subject: `${baseId}-subject`,
    message: `${baseId}-message`,
  };

  const [category, setCategory] = useState<string>(enquiryCategories[0].value);
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [draft, setDraft] = useState<Draft | null>(null);
  const [copied, setCopied] = useState<"idle" | "copied" | "failed">("idle");

  const selected =
    enquiryCategories.find((entry) => entry.value === category) ?? enquiryCategories[0];
  const errorCount = Object.keys(errors).length;

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: Errors = {};
    const cleanName = name.trim();
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();

    if (cleanName.length < 2 || cleanName.length > 80) {
      next.name = "Enter your name (2 to 80 characters).";
    }
    if (cleanSubject.length < 3 || cleanSubject.length > 100) {
      next.subject = "Enter a subject (3 to 100 characters).";
    }
    if (cleanMessage.length < 20) {
      next.message = "Write a message of at least 20 characters so that we can help.";
    } else if (cleanMessage.length > MAX_MESSAGE) {
      next.message = `Keep the message under ${MAX_MESSAGE} characters.`;
    }

    const subjectLine = `[${selected.label}] ${cleanSubject}`;
    const body = `Name: ${cleanName}\nEnquiry type: ${selected.label}\n\n${cleanMessage}`;
    const href = `mailto:${email}?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(body)}`;

    if (!next.message && href.length > MAX_MAILTO_LENGTH) {
      next.message = `This message is too long to pass to an email app. Shorten it, or write to ${email} directly.`;
    }

    setErrors(next);
    const firstInvalid = (["name", "subject", "message"] as const).find((key) => next[key]);
    if (firstInvalid) {
      setDraft(null);
      document.getElementById(ids[firstInvalid])?.focus();
      return;
    }

    setCopied("idle");
    setDraft({ href, subject: subjectLine, body });
    window.location.href = href;
  }

  async function copyDraft() {
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(
        `To: ${email}\nSubject: ${draft.subject}\n\n${draft.body}`,
      );
      setCopied("copied");
    } catch {
      setCopied("failed");
    }
  }

  if (draft) {
    return (
      <div role="status" className="space-y-5 rounded-2xl border border-primary/30 bg-primary/5 p-5 sm:p-6">
        <div>
          <p className="flex items-center gap-2 font-semibold">
            <Check aria-hidden="true" className="size-5 text-primary" />
            Your email draft is ready
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            We asked your email app to open a new message to {email}.{" "}
            <strong className="font-semibold text-foreground">
              Nothing has been sent until you press Send in your email app.
            </strong>{" "}
            If nothing opened, which is common when you use webmail, copy the message
            below and send it to {email} yourself.
          </p>
        </div>
        <pre className="max-h-60 overflow-auto rounded-lg border bg-charcoal/60 p-4 text-sm leading-relaxed whitespace-pre-wrap">
          {`Subject: ${draft.subject}\n\n${draft.body}`}
        </pre>
        <div className="flex flex-wrap gap-3">
          <a href={draft.href} className={buttonStyles({ size: "md" })}>
            <Mail aria-hidden="true" className="size-4" />
            Open email app again
          </a>
          <Button variant="secondary" onClick={copyDraft}>
            <Copy aria-hidden="true" className="size-4" />
            {copied === "copied" ? "Copied" : copied === "failed" ? "Copy failed" : "Copy message"}
          </Button>
          <Button variant="ghost" onClick={() => setDraft(null)}>
            <Pencil aria-hidden="true" className="size-4" />
            Edit message
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {errorCount > 0 && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/5 p-4 text-sm font-semibold"
        >
          <AlertCircle aria-hidden="true" className="size-5 shrink-0 text-amber-400" />
          Please fix {errorCount} {errorCount === 1 ? "field" : "fields"} below.
        </div>
      )}

      <div>
        <label htmlFor={ids.category} className="block text-sm font-semibold">
          What is your enquiry about?
        </label>
        <select
          id={ids.category}
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          aria-describedby={`${ids.category}-hint`}
          className={`${inputClass} mt-2 h-11`}
        >
          {enquiryCategories.map((entry) => (
            <option key={entry.value} value={entry.value}>
              {entry.label}
            </option>
          ))}
        </select>
        <p id={`${ids.category}-hint`} className="mt-1.5 text-xs text-muted">
          {selected.description}
        </p>
      </div>

      <div>
        <label htmlFor={ids.name} className="block text-sm font-semibold">
          Your name
        </label>
        <input
          id={ids.name}
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          autoComplete="name"
          maxLength={80}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? `${ids.name}-error` : undefined}
          className={`${inputClass} mt-2 h-11`}
        />
        {errors.name && (
          <p id={`${ids.name}-error`} className="mt-1.5 text-sm text-amber-400">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor={ids.subject} className="block text-sm font-semibold">
          Subject
        </label>
        <input
          id={ids.subject}
          type="text"
          value={subject}
          onChange={(event) => setSubject(event.target.value)}
          maxLength={100}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? `${ids.subject}-error` : undefined}
          className={`${inputClass} mt-2 h-11`}
        />
        {errors.subject && (
          <p id={`${ids.subject}-error`} className="mt-1.5 text-sm text-amber-400">
            {errors.subject}
          </p>
        )}
      </div>

      <div>
        <label htmlFor={ids.message} className="block text-sm font-semibold">
          Message
        </label>
        <textarea
          id={ids.message}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          rows={7}
          maxLength={MAX_MESSAGE}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? `${ids.message}-error ${ids.message}-count` : `${ids.message}-count`
          }
          className={`${inputClass} mt-2 min-h-40 py-3 leading-relaxed`}
        />
        <div className="mt-1.5 flex items-start justify-between gap-4">
          <div id={`${ids.message}-error`}>
            {errors.message && <p className="text-sm text-amber-400">{errors.message}</p>}
          </div>
          <p id={`${ids.message}-count`} className="shrink-0 text-xs text-muted">
            {message.length}/{MAX_MESSAGE}
          </p>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-muted">
        This form does not send your message to our website. It prepares an email in your
        own email app, and you send it from there. Do not include passwords, one-time
        passwords, PAN or account details.
      </p>

      <Button type="submit" size="lg">
        <Mail aria-hidden="true" className="size-4" />
        Prepare email
      </Button>
    </form>
  );
}