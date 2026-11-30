"use client";

import { useRef, useState, type FormEvent } from "react";
import { flushSync } from "react-dom";
import { enquiryIntents, enquirySectors, type EnquiryResponse } from "@/lib/enquiry-options";

type Status =
  | { state: "idle" | "sending" | "sent" }
  | { state: "error"; message: string; fieldErrors?: Partial<Record<string, string[]>> };

const inputClass =
  "w-full rounded border border-steel bg-white px-3 py-2.5 text-base outline-none focus:border-navy focus:ring-1 focus:ring-navy";

const cardClass = "rounded border border-mist bg-white p-[21px] md:p-[27px] lg:p-8";

export function ContactForm({ opportunity }: { opportunity?: string }) {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const thanks = useRef<HTMLDivElement>(null);
  const errorFor = (field: string) => (status.state === "error" ? status.fieldErrors?.[field]?.[0] : undefined);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus({ state: "sending" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const result = (await response.json()) as EnquiryResponse;
      if (result.ok) {
        form.reset();
        flushSync(() => setStatus({ state: "sent" }));
        const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
        thanks.current?.scrollIntoView({ block: "center", behavior: smooth ? "smooth" : "instant" });
        thanks.current?.focus({ preventScroll: true });
      } else {
        flushSync(() => setStatus({ state: "error", message: result.error, fieldErrors: result.fieldErrors }));
        (Array.from(form.elements) as HTMLInputElement[]).find((field) => result.fieldErrors?.[field.name])?.focus();
      }
    } catch {
      setStatus({ state: "error", message: "Network error. Please try again." });
    }
  }

  if (status.state === "sent") {
    return (
      <div ref={thanks} tabIndex={-1} role="status" className={`${cardClass} self-start outline-none`}>
        <h2 className="font-display text-2xl text-navy">Thank you — your enquiry has been sent.</h2>
        <p className="mt-2 text-sm">MKM will review it and contact you about the appropriate next step.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className={`${cardClass} space-y-4 md:space-y-5 lg:space-y-6`}>
      <fieldset>
        <legend className="mb-3 text-sm font-semibold">
          I&apos;m looking to <span className="text-ember">*</span>
        </legend>
        <div className="grid gap-x-2 sm:grid-cols-2 md:gap-y-2 lg:grid-cols-1 xl:grid-cols-2">
          {enquiryIntents.map((intent) => (
            <label key={intent} className="flex min-h-11 items-center gap-2 text-sm">
              <input type="radio" name="intent" value={intent} required className="accent-navy" />
              {intent}
            </label>
          ))}
        </div>
        <FieldError message={errorFor("intent")} />
      </fieldset>

      <Field label="Sector" optional error={errorFor("sector")}>
        <select name="sector" defaultValue="" className={inputClass}>
          <option value="">Select a sector</option>
          {enquirySectors.map((sector) => (
            <option key={sector} value={sector}>
              {sector}
            </option>
          ))}
        </select>
      </Field>

      <div className="grid gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-1 lg:gap-6 xl:grid-cols-2">
        <Field label="Name" error={errorFor("name")}>
          <input name="name" autoComplete="name" required placeholder="Your full name" className={inputClass} />
        </Field>
        <Field label="Company / Organisation" optional error={errorFor("company")}>
          <input name="company" autoComplete="organization" placeholder="Company name" className={inputClass} />
        </Field>
        <Field label="Email" error={errorFor("email")}>
          <input name="email" type="email" autoComplete="email" required placeholder="you@company.com" className={inputClass} />
        </Field>
        <Field label="Phone / WhatsApp" optional error={errorFor("phone")}>
          <input name="phone" type="tel" autoComplete="tel" placeholder="+971 XX XXX XXXX" className={inputClass} />
        </Field>
      </div>

      <Field label="Briefly describe what you're trying to achieve" error={errorFor("message")}>
        <textarea
          name="message"
          rows={5}
          required
          placeholder="Tell us the objective, current situation and anything important we should understand."
          className={inputClass}
        />
      </Field>

      {opportunity ? <input type="hidden" name="opportunity" value={opportunity} /> : null}

      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <p className="rounded bg-mist/60 p-4 text-xs">
        Please do not submit confidential documents or sensitive financial information through this form.
      </p>

      {status.state === "error" ? (
        <p role="alert" className="text-sm text-ember">
          {status.message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status.state === "sending"}
        className="w-full rounded bg-navy px-6 py-3.5 font-ui text-sm font-semibold text-white transition hover:bg-navy/90 disabled:opacity-60"
      >
        {status.state === "sending" ? "Sending…" : "Get In Touch"}
      </button>
    </form>
  );
}

function Field({
  label,
  optional,
  error,
  children,
}: {
  label: string;
  optional?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold">
        {label} {optional ? <span className="font-normal text-slate">(optional)</span> : <span className="text-ember">*</span>}
      </span>
      {children}
      <FieldError message={error} />
    </label>
  );
}

function FieldError({ message }: { message?: string }) {
  return message ? <span className="mt-1 block text-xs text-ember">{message}</span> : null;
}
