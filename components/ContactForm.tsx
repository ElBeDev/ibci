"use client";

import { FormEvent, useState } from "react";
import { CONTACT_REASONS } from "@/lib/site-data";

type Status = "idle" | "submitting" | "success" | "error";

const FIELD_CLASS =
  "w-full rounded-xl border border-cream-300 bg-cream-50 px-4 py-3 text-sm text-ink-900 placeholder:text-ink-300 transition-colors focus:border-forest-700 focus:outline-none focus:ring-2 focus:ring-lime-400/60";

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
        <Field label="Full Name" name="name" type="text" placeholder="Jane Doe" required />
        <Field label="Phone" name="phone" type="tel" placeholder="(404) 000-0000" required />
      </div>
      <Field label="Email" name="email" type="email" placeholder="you@example.com" required />

      <label className="flex flex-col gap-1.5">
        <span className="text-[13px] font-semibold text-forest-950">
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

      <label className="flex flex-col gap-1.5">
        <span className="text-[13px] font-semibold text-forest-950">Message</span>
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Tell us a little about your situation."
          className={`${FIELD_CLASS} resize-none`}
        />
      </label>

      {status === "error" && (
        <p className="text-sm text-red-700">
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
        className="mt-2 inline-flex items-center justify-center rounded-full bg-forest-900 px-6 py-3.5 text-sm font-semibold text-cream-50 transition-colors hover:bg-forest-800 disabled:opacity-60"
      >
        {status === "submitting" ? "Sending..." : "Request a Consultation"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type,
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[13px] font-semibold text-forest-950">{label}</span>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className={FIELD_CLASS}
      />
    </label>
  );
}
