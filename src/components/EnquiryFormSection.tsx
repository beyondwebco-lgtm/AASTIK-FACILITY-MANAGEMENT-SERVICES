"use client";

import { useState, FormEvent } from "react";
import { Send, CheckCircle2, AlertCircle, Phone, MessageCircle } from "lucide-react";
import { SERVICES } from "@/data/services";
import { PROPERTY_TYPES, SITE_CONFIG } from "@/data/site";
import { Reveal } from "./MotionPrimitives";

interface EnquiryFormSectionProps {
  defaultService?: string;
  compact?: boolean;
}

interface FormState {
  fullName: string;
  mobile: string;
  email: string;
  service: string;
  propertyType: string;
  propertyLocation: string;
  notes: string;
}

interface FormErrors {
  fullName?: string;
  mobile?: string;
  email?: string;
  service?: string;
  propertyType?: string;
  propertyLocation?: string;
}

function normalizeIndianMobile(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10 && /^[6-9]\d{9}$/.test(digits)) {
    return digits;
  }
  if (digits.length === 12 && digits.startsWith("91")) {
    const local = digits.slice(2);
    if (/^[6-9]\d{9}$/.test(local)) return local;
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    const local = digits.slice(1);
    if (/^[6-9]\d{9}$/.test(local)) return local;
  }
  return null;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function EnquiryFormSection({
  defaultService = "",
  compact = false,
}: EnquiryFormSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: "",
    mobile: "",
    email: "",
    service: defaultService,
    propertyType: "",
    propertyLocation: "",
    notes: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }

    if (!normalizeIndianMobile(form.mobile)) {
      nextErrors.mobile =
        "Please enter a valid 10-digit Indian mobile number (e.g., 98XXXXXXXX).";
    }

    if (form.email.trim() && !isValidEmail(form.email)) {
      nextErrors.email = "Please enter a valid email address or leave it blank.";
    }

    if (!form.service) {
      nextErrors.service = "Please select a facility management service.";
    }

    if (!form.propertyType) {
      nextErrors.propertyType = "Please select your property type.";
    }

    if (!form.propertyLocation.trim() || form.propertyLocation.trim().length < 2) {
      nextErrors.propertyLocation = "Please enter your property location.";
    }

    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmittedUrl(null);
      return;
    }

    const cleanMobile = normalizeIndianMobile(form.mobile) || form.mobile.trim();
    const messageLines = [
      `Hello ${SITE_CONFIG.businessName},`,
      "I would like to request a quotation with the following details:",
      "",
      `*Full Name:* ${form.fullName.trim()}`,
      `*Mobile Number:* +91 ${cleanMobile}`,
      form.email.trim() ? `*Email:* ${form.email.trim()}` : null,
      `*Service Required:* ${form.service}`,
      `*Property Type:* ${form.propertyType}`,
      `*Property Location:* ${form.propertyLocation.trim()}`,
      form.notes.trim()
        ? `*Additional Requirements:* ${form.notes.trim()}`
        : null,
    ].filter(Boolean);

    const whatsappUrl = `${SITE_CONFIG.whatsappHref}?text=${encodeURIComponent(
      messageLines.join("\n")
    )}`;

    setSubmittedUrl(whatsappUrl);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const clearError = (field: keyof FormErrors) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section
      id="quote-form"
      className={compact ? "py-4" : "bg-white py-20 lg:py-24"}
    >
      <div className={compact ? "" : "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"}>
        <div
          className={
            compact
              ? ""
              : "grid grid-cols-1 items-start gap-12 lg:grid-cols-12"
          }
        >
          {!compact && (
            <Reveal className="lg:col-span-5">
              <span className="inline-block rounded-full bg-[#0866C6]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0866C6]">
                Request a Quotation
              </span>
              <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#071D3B] sm:text-4xl">
                Get a Custom Facility Management Quote
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Share your property details and service preferences below.
                Submitting the form opens a structured WhatsApp enquiry
                directly with our business representative—no sign-up or waiting
                required.
              </p>

              <div className="mt-8 space-y-4 rounded-2xl border border-slate-200/80 bg-[#F4F8FC] p-6">
                <p className="font-heading text-sm font-bold uppercase tracking-wider text-[#071D3B]">
                  Prefer Direct Contact?
                </p>
                <div className="flex flex-col gap-3">
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="inline-flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-[#071D3B] ring-1 ring-slate-200 transition-colors hover:ring-[#0866C6] hover:text-[#0866C6]"
                  >
                    <Phone className="h-4 w-4 text-[#0866C6]" aria-hidden="true" />
                    <span>Call {SITE_CONFIG.phoneDisplay}</span>
                  </a>
                  <a
                    href={SITE_CONFIG.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-[#071D3B] ring-1 ring-slate-200 transition-colors hover:ring-[#16A34A] hover:text-[#16A34A]"
                  >
                    <MessageCircle
                      className="h-4 w-4 text-[#16A34A]"
                      aria-hidden="true"
                    />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
                <p className="text-xs leading-relaxed text-slate-500">
                  Your form details are formatted on your device and sent
                  directly to WhatsApp without storing personal data on a
                  server.
                </p>
              </div>
            </Reveal>
          )}

          <Reveal delay={compact ? 0 : 0.08} className={compact ? "" : "lg:col-span-7"}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-8"
            >
              <div className="mb-6 border-b border-slate-100 pb-4">
                <h3 className="font-heading text-xl font-bold text-[#071D3B]">
                  Service Enquiry Form
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Fields marked with * are required to prepare your quotation
                  enquiry.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="enquiry-full-name"
                    className="block text-sm font-semibold text-[#142033]"
                  >
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="enquiry-full-name"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    value={form.fullName}
                    onChange={(e) => {
                      setForm({ ...form, fullName: e.target.value });
                      clearError("fullName");
                    }}
                    placeholder="Enter your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    className={`mt-1.5 min-h-[46px] w-full rounded-xl border px-4 py-3 text-base sm:text-sm text-[#142033] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
                      errors.fullName
                        ? "border-red-400 bg-red-50/40 focus:ring-red-200"
                        : "border-slate-200 bg-[#F4F8FC]/60 focus:border-[#0866C6] focus:bg-white focus:ring-[#159CE4]/25"
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                {/* Mobile Number */}
                <div>
                  <label
                    htmlFor="enquiry-mobile"
                    className="block text-sm font-semibold text-[#142033]"
                  >
                    Mobile Number <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="enquiry-mobile"
                    name="mobile"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={form.mobile}
                    onChange={(e) => {
                      setForm({ ...form, mobile: e.target.value });
                      clearError("mobile");
                    }}
                    placeholder="+91 98XXXXXXXX"
                    aria-invalid={Boolean(errors.mobile)}
                    className={`mt-1.5 min-h-[46px] w-full rounded-xl border px-4 py-3 text-base sm:text-sm text-[#142033] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
                      errors.mobile
                        ? "border-red-400 bg-red-50/40 focus:ring-red-200"
                        : "border-slate-200 bg-[#F4F8FC]/60 focus:border-[#0866C6] focus:bg-white focus:ring-[#159CE4]/25"
                    }`}
                  />
                  {errors.mobile && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.mobile}</span>
                    </p>
                  )}
                </div>

                {/* Email Address (Optional) */}
                <div>
                  <label
                    htmlFor="enquiry-email"
                    className="block text-sm font-semibold text-[#142033]"
                  >
                    Email Address{" "}
                    <span className="text-xs font-normal text-slate-500">
                      (Optional)
                    </span>
                  </label>
                  <input
                    id="enquiry-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      clearError("email");
                    }}
                    placeholder="name@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`mt-1.5 min-h-[46px] w-full rounded-xl border px-4 py-3 text-base sm:text-sm text-[#142033] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
                      errors.email
                        ? "border-red-400 bg-red-50/40 focus:ring-red-200"
                        : "border-slate-200 bg-[#F4F8FC]/60 focus:border-[#0866C6] focus:bg-white focus:ring-[#159CE4]/25"
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                {/* Service Required */}
                <div>
                  <label
                    htmlFor="enquiry-service"
                    className="block text-sm font-semibold text-[#142033]"
                  >
                    Service Required <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="enquiry-service"
                    name="service"
                    value={form.service}
                    onChange={(e) => {
                      setForm({ ...form, service: e.target.value });
                      clearError("service");
                    }}
                    aria-invalid={Boolean(errors.service)}
                    className={`mt-1.5 min-h-[46px] w-full rounded-xl border px-4 py-3 text-base sm:text-sm text-[#142033] transition-colors focus:outline-none focus:ring-2 ${
                      errors.service
                        ? "border-red-400 bg-red-50/40 focus:ring-red-200"
                        : "border-slate-200 bg-[#F4F8FC]/60 focus:border-[#0866C6] focus:bg-white focus:ring-[#159CE4]/25"
                    }`}
                  >
                    <option value="">Select a service</option>
                    {SERVICES.map((service) => (
                      <option key={service.slug} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.service}</span>
                    </p>
                  )}
                </div>

                {/* Property Type */}
                <div>
                  <label
                    htmlFor="enquiry-property-type"
                    className="block text-sm font-semibold text-[#142033]"
                  >
                    Property Type <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="enquiry-property-type"
                    name="propertyType"
                    value={form.propertyType}
                    onChange={(e) => {
                      setForm({ ...form, propertyType: e.target.value });
                      clearError("propertyType");
                    }}
                    aria-invalid={Boolean(errors.propertyType)}
                    className={`mt-1.5 min-h-[46px] w-full rounded-xl border px-4 py-3 text-base sm:text-sm text-[#142033] transition-colors focus:outline-none focus:ring-2 ${
                      errors.propertyType
                        ? "border-red-400 bg-red-50/40 focus:ring-red-200"
                        : "border-slate-200 bg-[#F4F8FC]/60 focus:border-[#0866C6] focus:bg-white focus:ring-[#159CE4]/25"
                    }`}
                  >
                    <option value="">Select property type</option>
                    {PROPERTY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  {errors.propertyType && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.propertyType}</span>
                    </p>
                  )}
                </div>

                {/* Property Location */}
                <div>
                  <label
                    htmlFor="enquiry-location"
                    className="block text-sm font-semibold text-[#142033]"
                  >
                    Property Location <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="enquiry-location"
                    name="propertyLocation"
                    type="text"
                    value={form.propertyLocation}
                    onChange={(e) => {
                      setForm({ ...form, propertyLocation: e.target.value });
                      clearError("propertyLocation");
                    }}
                    placeholder="e.g., Whitefield, Bengaluru"
                    aria-invalid={Boolean(errors.propertyLocation)}
                    className={`mt-1.5 min-h-[46px] w-full rounded-xl border px-4 py-3 text-base sm:text-sm text-[#142033] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
                      errors.propertyLocation
                        ? "border-red-400 bg-red-50/40 focus:ring-red-200"
                        : "border-slate-200 bg-[#F4F8FC]/60 focus:border-[#0866C6] focus:bg-white focus:ring-[#159CE4]/25"
                    }`}
                  />
                  {errors.propertyLocation && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.propertyLocation}</span>
                    </p>
                  )}
                </div>

                {/* Additional Requirements */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="enquiry-notes"
                    className="block text-sm font-semibold text-[#142033]"
                  >
                    Additional Requirements
                  </label>
                  <textarea
                    id="enquiry-notes"
                    name="notes"
                    rows={4}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Share approximate area, number of units/floors, preferred schedule or multiple services needed..."
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F4F8FC]/60 px-4 py-3 text-base sm:text-sm text-[#142033] placeholder:text-slate-400 transition-colors focus:border-[#0866C6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#159CE4]/25"
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F59E42] px-7 py-3.5 text-sm font-bold text-[#071D3B] shadow-md transition-all duration-200 hover:bg-[#e58d30] hover:shadow-lg active:scale-[0.99]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send Enquiry via WhatsApp</span>
                </button>
                <span className="text-xs text-slate-500">
                  Redirects safely to WhatsApp ({SITE_CONFIG.phoneDisplay})
                </span>
              </div>

              {submittedUrl && (
                <div
                  role="status"
                  className="mt-5 flex flex-col gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    <p>
                      Your WhatsApp enquiry message is ready. If WhatsApp did
                      not open automatically, click the button to continue.
                    </p>
                  </div>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center justify-center rounded-xl bg-[#16A34A] px-4 py-2 text-xs font-bold text-white hover:bg-[#15803D]"
                  >
                    Open WhatsApp
                  </a>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
