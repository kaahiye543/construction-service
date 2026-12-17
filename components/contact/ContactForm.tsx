"use client";

import { useState, type FormEvent } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import {
  buildWhatsAppInquiryMessage,
  contact,
  getWhatsAppUrl,
  services,
} from "@/lib/site";

type FormState = {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const initial: FormState = {
  name: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<FormErrors>({});
  const [fallbackWhatsAppUrl, setFallbackWhatsAppUrl] = useState<string | null>(
    null,
  );

  function validate(values: FormState): FormErrors {
    const next: FormErrors = {};
    if (!values.name.trim()) next.name = "Full name is required.";
    if (!values.email.trim()) {
      next.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      next.email = "Enter a valid email address.";
    }
    if (values.phone && !/^[\d\s+()-]{7,}$/.test(values.phone)) {
      next.phone = "Enter a valid phone number.";
    }
    if (!values.service) next.service = "Please select a service.";
    if (!values.message.trim() || values.message.trim().length < 12) {
      next.message = "Please describe your project (at least 12 characters).";
    }
    return next;
  }

  function openWhatsAppWithInquiry(values: FormState) {
    const serviceTitle =
      services.find((s) => s.slug === values.service)?.title ?? values.service;

    const url = getWhatsAppUrl(
      buildWhatsAppInquiryMessage({
        name: values.name,
        email: values.email,
        phone: values.phone,
        serviceTitle,
        projectDescription: values.message,
      }),
    );

    const opened = window.open(url, "_blank", "noopener,noreferrer");
    if (!opened) {
      setFallbackWhatsAppUrl(url);
      return;
    }

    setFallbackWhatsAppUrl(null);
    setForm(initial);
    setErrors({});
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    openWhatsAppWithInquiry(form);
  }

  const fieldClass =
    "mt-2 w-full rounded-lg border border-line bg-white px-4 py-3 text-sm text-foreground shadow-sm transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-line bg-white p-6 shadow-sm sm:p-8"
    >
      <p className="mb-6 text-sm leading-7 text-muted">
        Complete the form below and select{" "}
        <span className="font-semibold text-foreground">Send via WhatsApp</span>{" "}
        to open WhatsApp to REDO (
        <span className="whitespace-nowrap">{contact.whatsapp.display}</span>)
        with your
        details pre-filled. Fields marked with{" "}
        <span className="text-brand">*</span> are required.
      </p>

      {fallbackWhatsAppUrl ? (
        <div
          className="mb-6 rounded-lg border border-brand/30 bg-paper px-4 py-3 text-sm leading-7 text-muted"
          role="status"
        >
          Your browser blocked the pop-up. Tap the button below to open
          WhatsApp with your message.
          <ButtonLink href={fallbackWhatsAppUrl} className="mt-3">
            Open WhatsApp
          </ButtonLink>
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="min-w-0 sm:col-span-1">
          <label htmlFor="name" className="text-sm font-semibold">
            Full Name <span className="text-brand">*</span>
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            className={fieldClass}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name ? (
            <p id="name-error" className="mt-1.5 text-xs text-red-600">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div className="min-w-0">
          <label htmlFor="email" className="text-sm font-semibold">
            Email <span className="text-brand">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className={fieldClass}
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email ? (
            <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>
          ) : null}
        </div>

        <div className="min-w-0 sm:col-span-2">
          <label htmlFor="phone" className="text-sm font-semibold">
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className={fieldClass}
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          {errors.phone ? (
            <p className="mt-1.5 text-xs text-red-600">{errors.phone}</p>
          ) : null}
        </div>

        <div className="min-w-0 sm:col-span-2">
          <label htmlFor="service" className="text-sm font-semibold">
            Service Required <span className="text-brand">*</span>
          </label>
          <select
            id="service"
            name="service"
            className={fieldClass}
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
          >
            <option value="">Select a service</option>
            {services.map((service) => (
              <option key={service.slug} value={service.slug}>
                {service.title}
              </option>
            ))}
          </select>
          {errors.service ? (
            <p className="mt-1.5 text-xs text-red-600">{errors.service}</p>
          ) : null}
        </div>

        <div className="min-w-0 sm:col-span-2">
          <label htmlFor="message" className="text-sm font-semibold">
            Project Description <span className="text-brand">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            className={`${fieldClass} resize-y`}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />
          {errors.message ? (
            <p className="mt-1.5 text-xs text-red-600">{errors.message}</p>
          ) : null}
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:w-auto"
      >
        Send via WhatsApp
      </button>
    </form>
  );
}