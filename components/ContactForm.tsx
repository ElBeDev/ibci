"use client";

import { FormEvent, useState } from "react";
import { SubmitButton } from "./Button";
import { BUSINESS, CONTACT_REASONS } from "@/lib/site-data";

type Status = "idle" | "submitting" | "success" | "error";

// Always rendered on an ink surface.
const FIELD_CLASS =
  "w-full rounded-none border-0 border-b border-white/50 bg-ink-soft px-4 py-4 text-base text-white transition-colors focus:border-white focus:outline-2 focus:outline-offset-0 focus:outline-white/60";

const LABEL_CLASS = "text-sm font-normal text-white";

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
      <div role="status" className="bg-mint p-8 text-ink">
        <p className="text-[28px] leading-tight">Thank you.</p>
        <p className="mt-3 text-[17px] leading-relaxed">
          Your message has been received. Our office will contact you shortly
          to discuss your tax and accounting needs.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Field label="Full Name" name="name" type="text" autoComplete="name" required />
        <Field label="Phone" name="phone" type="tel" autoComplete="tel" required />
      </div>
      <Field label="Email" name="email" type="email" autoComplete="email" required />

      <label className="flex flex-col gap-2">
        <span className={LABEL_CLASS}>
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
        <span className={LABEL_CLASS}>Message</span>
        <textarea
          name="message"
          required
          rows={5}
          className={`${FIELD_CLASS} resize-none`}
        />
        <span className="text-sm text-white/70">
          A sentence or two about your situation is enough to get started.
        </span>
      </label>

      {status === "error" && (
        <p role="alert" className="text-base text-danger">
          Something went wrong sending your message. Please call{" "}
          <a href={`tel:${BUSINESS.phoneTel}`} className="font-medium underline">
            {BUSINESS.phoneDisplay}
          </a>{" "}
          instead.
        </p>
      )}

      <div className="mt-2">
        <SubmitButton disabled={status === "submitting"}>
          {status === "submitting" ? "Sending..." : "Schedule a Consultation"}
        </SubmitButton>
      </div>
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
      <span className={LABEL_CLASS}>{label}</span>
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
