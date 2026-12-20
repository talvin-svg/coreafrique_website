"use client";

import { useState } from "react";
import { Arrow } from "@/components/ui/Arrow";
import { type ContactFormData, getEmptyFormData, submitContactForm } from "@/lib/services/contact";
import { button } from "@/lib/utils/button";

const field =
  "w-full rounded-xl border border-line-strong bg-paper px-4 py-3.5 text-[15px] text-ink placeholder:text-subtle transition-[border-color,box-shadow] outline-none focus:border-teal focus:ring-4 focus:ring-teal/10";
const label = "mb-2 block text-sm font-medium";

export function ContactForm() {
  const [data, setData] = useState<ContactFormData>(getEmptyFormData());
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setData({ ...data, [e.target.name]: e.target.value });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setError(null);
    const result = await submitContactForm(data);
    if (result.success) {
      setStatus("sent");
      setData(getEmptyFormData());
    } else {
      setError(result.error || "An error occurred");
      setStatus("idle");
    }
  };

  if (status === "sent") {
    return (
      <div role="status" className="rounded-3xl border border-teal/25 bg-teal/5 p-8">
        <p className="eyebrow text-teal">Message received</p>
        <h3 className="mt-3 font-display text-3xl font-light tracking-tight">Thank you for reaching out.</h3>
        <p className="mt-3 leading-relaxed text-muted">We&apos;ll get back to you within 1–2 business days.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {error && (
        <p role="alert" className="rounded-xl border border-burgundy/30 bg-burgundy/5 px-4 py-3 text-sm text-burgundy">
          {error}
        </p>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>Full name <span className="text-burgundy">*</span></label>
          <input id="name" name="name" required autoComplete="name" value={data.name} onChange={onChange} className={field} placeholder="Ama Mensah" />
        </div>
        <div>
          <label htmlFor="email" className={label}>Email <span className="text-burgundy">*</span></label>
          <input id="email" name="email" type="email" required autoComplete="email" value={data.email} onChange={onChange} className={field} placeholder="you@company.com" />
        </div>
      </div>
      <div>
        <label htmlFor="company" className={label}>Company / organisation</label>
        <input id="company" name="company" autoComplete="organization" value={data.company} onChange={onChange} className={field} placeholder="Optional" />
      </div>
      <div>
        <label htmlFor="subject" className={label}>Subject <span className="text-burgundy">*</span></label>
        <select id="subject" name="subject" required value={data.subject} onChange={onChange} className={field}>
          <option value="">Select a subject</option>
          <option value="investment-advisory">Investment Advisory</option>
          <option value="blockchain-education">Blockchain Education</option>
          <option value="partnership">Partnership Opportunity</option>
          <option value="general">General Inquiry</option>
        </select>
      </div>
      <div>
        <label htmlFor="message" className={label}>Message <span className="text-burgundy">*</span></label>
        <textarea id="message" name="message" required rows={6} value={data.message} onChange={onChange} className={`${field} resize-none`} placeholder="Tell us about your project or inquiry…" />
      </div>
      <button type="submit" disabled={status === "sending"} className={button("primary", "lg", "w-full disabled:cursor-not-allowed disabled:opacity-60")}>
        {status === "sending" ? "Sending…" : <>Send message <Arrow /></>}
      </button>
    </form>
  );
}
