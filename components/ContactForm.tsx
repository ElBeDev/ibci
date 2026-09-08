"use client";

import { FormEvent, useState } from "react";
import { CONTACT_REASONS } from "@/lib/site-data";

type Status = "idle" | "submitting" | "success" | "error";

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
      <div className="rounded-sm border border-gold-400/40 bg-gold-300/10 p-8 text-center">
        <p className="font-serif text-xl text-navy-950">Thank you.</p>
        <p className="mt-2 text-sm leading-relaxed text-ink-500">
          Your message has been received. Our office will contact you shortly
          to discuss your tax and accounting needs.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Full Name" name="name" type="text" required />
        <Field label="Phone" name="phone" type="tel" required />
      </div>
      <Field label="Email" name="email" type="email" required />

      <label className="flex flex-col gap-2">
        <span className="text-sm font-medium text-navy-900">
          I&rsquo;m contacting you about
        </span>
        <select
          name="reason"
          required
          defaultValue=""
          className="rounded-sm border border-navy-900/20 bg-ivory-50 px-4 py-3 text-sm text-navy-950 focus:border-gold-500 focus:outline-none"
        >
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
        <span className="text-sm font-medium text-navy-900">Message</span>
        <textarea
          name="message"
          required
          rows={5}
          className="resize-none rounded-sm border border-navy-900/20 bg-ivory-50 px-4 py-3 text-sm text-navy-950 focus:border-gold-500 focus:outline-none"
        />
      </label>

      {status === "error" && (
        <p className="text-sm text-red-700">
          Something went wrong sending your message. Please call{" "}
          <a href="tel:+14048227947" className="underline">
            404-822-7947
          </a>{" "}
          instead.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-2 inline-flex items-center justify-center rounded-sm bg-navy-950 px-6 py-4 text-sm font-medium tracking-wide text-ivory-50 uppercase transition-colors hover:bg-navy-800 disabled:opacity-60"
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
  required,
}: {
  label: string;
  name: string;
  type: string;
  required?: boolean;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-sm font-medium text-navy-900">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        className="rounded-sm border border-navy-900/20 bg-ivory-50 px-4 py-3 text-sm text-navy-950 focus:border-gold-500 focus:outline-none"
      />
    </label>
  );
}
