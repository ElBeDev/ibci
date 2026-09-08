"use client";

import { FormEvent, useState } from "react";
import { CONTACT_REASONS } from "@/lib/site-data";

type Status = "idle" | "submitting" | "success" | "error";

const FIELD_CLASS =
  "w-full rounded-xl border border-cream-300 bg-cream-50 px-4 py-3 text-sm text-ink-900 placeholder:text-ink-500 transition-colors focus:border-mark focus:outline-none focus:ring-2 focus:ring-lime-400/60";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl bg-lime-400 p-8 text-center">
        <p className="text-xl font-extrabold tracking-tight text-forest-950">
          Thank you.
        </p>
        <p className="mt-2 text-sm leading-relaxed text-forest-900/80">
          Your message has been received. Our office will contact you shortly
          to discuss your tax and accounting needs.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Full Name" name="name" type="text" autoComplete="name" required />
        <Field label="Phone" name="phone" type="tel" autoComplete="tel" required />
      </div>
      <Field label="Email" name="email" type="email" autoComplete="email" required />

      <label className="flex flex-col gap-2">
        <span className="text-[13px] font-semibold text-heading">
          I&rsquo;m contacting you about
        </span>
        <select name="reason" required defaultValue="" className={FIELD_CLASS}>
          <option value="" disabled>
            Select a topic
          </option>
          {CONTACT_REASONS.map((reason) => (
            <option key={reason} value={reason}>
              {reason}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-2">
        <span className="text-[13px] font-semibold text-heading">Message</span>
        <textarea
          name="message"
          required
          rows={5}
          className={`${FIELD_CLASS} resize-none`}
        />
        <span className="text-xs text-ink-500">
          A sentence or two about your situation is enough to get started.
        </span>
      </label>

      {status === "error" && (
        <p role="alert" className="text-sm text-danger">
          Something went wrong sending your message. Please call{" "}
          <a href="tel:+14048227947" className="font-semibold underline">
            404-822-7947
          </a>{" "}
          instead.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-2 inline-flex items-center justify-center rounded-full bg-cta px-6 py-3.5 text-sm font-semibold text-cta-text transition-colors hover:bg-cta-hover active:scale-[0.98] disabled:opacity-60"
      >
        {status === "submitting" ? "Sending..." : "Schedule a Consultation"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type,
  autoComplete,
  required,
}: {
  label: string;
  name: string;
  type: string;
  autoComplete?: string;
  required?: boolean;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-[13px] font-semibold text-heading">{label}</span>
      <input
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        className={FIELD_CLASS}
      />
    </label>
  );
}
