"use client";

import { useState, useEffect } from "react";
import { Send, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";
import {
  enquirySchema,
  serviceOptions,
  industryOptions,
  type EnquiryFormInput,
} from "@/lib/validation";
import { siteConfig } from "@/content/site";

interface EnquiryFormProps {
  source?: string;
  defaultService?: string;
  defaultIndustry?: string;
  onSuccess?: () => void;
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  embedded?: boolean;
}

type FieldErrors = Partial<Record<keyof EnquiryFormInput, string>>;

export function EnquiryForm({
  source = "Website Enquiry Form",
  defaultService = "",
  defaultIndustry = "",
  onSuccess,
  eyebrow = "PROJECT INTAKE",
  heading = "Tell us about your project.",
  subheading = "Share a little about your requirements. Our team will review your enquiry.",
  embedded = false,
}: EnquiryFormProps) {
  const [formData, setFormData] = useState<EnquiryFormInput>({
    submissionType: "enquiry",
    fullName: "",
    workEmail: "",
    phone: "",
    company: "",
    serviceOfInterest: defaultService,
    industry: defaultIndustry,
    budgetRange: "",
    preferredTimeline: "1–3 months",
    preferredContactMethod: "Email",
    projectDetails: "",
    source,
    website: "",
  });

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      source,
      serviceOfInterest: defaultService || prev.serviceOfInterest,
      industry: defaultIndustry || prev.industry,
    }));
  }, [source, defaultService, defaultIndustry]);

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverError, setServerError] = useState<string>("");

  const handleChange = (field: keyof EnquiryFormInput, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const resetForm = () => {
    setFormData({
      submissionType: "enquiry",
      fullName: "",
      workEmail: "",
      phone: "",
      company: "",
      serviceOfInterest: defaultService,
      industry: defaultIndustry,
      budgetRange: "",
      preferredTimeline: "1–3 months",
      preferredContactMethod: "Email",
      projectDetails: "",
      source,
      website: "",
    });
    setFieldErrors({});
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");

    const parsed = enquirySchema.safeParse(formData);
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof EnquiryFormInput | undefined;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      return;
    }

    setFieldErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const payload = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (payload.fieldErrors) {
          setFieldErrors(payload.fieldErrors);
        }
        setServerError(
          payload.error ||
            "We could not submit your enquiry right now. Please try again."
        );
        setStatus("error");
        return;
      }

      setStatus("success");
      resetForm();
      onSuccess?.();
    } catch {
      setServerError(
        "A network error occurred while submitting your enquiry. Please check your connection and retry."
      );
      setStatus("error");
    }
  };

  // Editorial-tech floating label input classes
  const floatingInputClass =
    "peer w-full rounded-[10px] border border-warm-border bg-cream px-3.5 pb-2.5 pt-6 text-sm text-ink placeholder-transparent transition-colors focus:border-maroon focus:bg-cream-card focus:outline-none dark:focus:border-amberwarm";

  const floatingLabelClass =
    "pointer-events-none absolute left-3.5 top-2 font-mono text-[9.5px] font-medium uppercase tracking-[0.12em] text-ink-soft transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-focus:top-2 peer-focus:text-[9.5px] peer-focus:text-maroon dark:peer-focus:text-amberwarm";

  const selectClass =
    "w-full rounded-[10px] border border-warm-border bg-cream px-3.5 pb-2.5 pt-6 text-sm text-ink transition-colors focus:border-maroon focus:bg-cream-card focus:outline-none dark:focus:border-amberwarm";

  const staticTopLabelClass =
    "pointer-events-none absolute left-3.5 top-2 font-mono text-[9.5px] font-medium uppercase tracking-[0.12em] text-ink-soft";

  return (
    <div className={embedded ? "" : "card-surface p-6 sm:p-8 lg:p-9"}>
      <div className="mb-6 border-b border-warm-divider pb-5">
        <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.15em] text-maroon dark:text-amberwarm">
          {eyebrow}
        </p>
        <h3 className="mt-1.5 font-serif text-[26px] font-semibold leading-tight text-ink sm:text-[28px]">
          {heading}
        </h3>
        <p className="mt-1 text-sm text-ink-muted">{subheading}</p>
      </div>

      {status === "success" ? (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, scale: 0.96, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[14px] border border-maroon/25 bg-peach/70 p-6 text-left"
        >
          <div className="flex items-start gap-3.5">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 280, damping: 18 }}
              className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-maroon text-white"
            >
              <CheckCircle2 aria-hidden="true" className="h-4.5 w-4.5" />
            </motion.div>
            <div>
              <h4 className="font-serif text-xl font-semibold text-ink">
                Enquiry Received
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                Thank you. Your enquiry has been received. We will respond within{" "}
                {siteConfig.contact.responseTime}.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-4 inline-flex items-center rounded-btn border border-warm-border bg-cream-card px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-maroon hover:text-maroon dark:hover:text-amberwarm"
              >
                Submit another enquiry
              </button>
            </div>
          </div>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <input type="hidden" name="source" value={formData.source} />
          <div aria-hidden="true" className="sr-only">
            <label htmlFor="tse-website-hp">Leave this field blank</label>
            <input
              id="tse-website-hp"
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={formData.website}
              onChange={(e) => handleChange("website", e.target.value)}
            />
          </div>

          {status === "error" && serverError && (
            <div
              role="alert"
              className="flex items-start justify-between gap-3 rounded-[10px] border border-maroon/35 bg-maroon-tint px-4 py-3 text-sm text-maroon dark:text-[#FCA5A5]"
            >
              <div className="flex items-start gap-2.5">
                <AlertCircle
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0"
                />
                <span>{serverError}</span>
              </div>
              <button
                type="submit"
                className="shrink-0 font-semibold underline underline-offset-2"
              >
                Retry
              </button>
            </div>
          )}

          {/* Row 1: Full Name + Work Email */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <div className="relative">
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  placeholder="Full Name"
                  value={formData.fullName}
                  onChange={(e) => handleChange("fullName", e.target.value)}
                  aria-invalid={Boolean(fieldErrors.fullName)}
                  className={floatingInputClass}
                />
                <label htmlFor="fullName" className={floatingLabelClass}>
                  FULL NAME <span className="text-maroon dark:text-amberwarm">*</span>
                </label>
              </div>
              {fieldErrors.fullName && (
                <p className="mt-1 text-xs text-maroon dark:text-[#FCA5A5]">
                  {fieldErrors.fullName}
                </p>
              )}
            </div>

            <div>
              <div className="relative">
                <input
                  id="workEmail"
                  name="workEmail"
                  type="email"
                  required
                  placeholder="Work Email"
                  value={formData.workEmail}
                  onChange={(e) => handleChange("workEmail", e.target.value)}
                  aria-invalid={Boolean(fieldErrors.workEmail)}
                  className={floatingInputClass}
                />
                <label htmlFor="workEmail" className={floatingLabelClass}>
                  WORK EMAIL <span className="text-maroon dark:text-amberwarm">*</span>
                </label>
              </div>
              {fieldErrors.workEmail && (
                <p className="mt-1 text-xs text-maroon dark:text-[#FCA5A5]">
                  {fieldErrors.workEmail}
                </p>
              )}
            </div>
          </div>

          {/* Row 2: Phone + Company */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="relative">
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                className={floatingInputClass}
              />
              <label htmlFor="phone" className={floatingLabelClass}>
                PHONE (OPTIONAL)
              </label>
            </div>

            <div className="relative">
              <input
                id="company"
                name="company"
                type="text"
                placeholder="Company"
                value={formData.company}
                onChange={(e) => handleChange("company", e.target.value)}
                className={floatingInputClass}
              />
              <label htmlFor="company" className={floatingLabelClass}>
                COMPANY (OPTIONAL)
              </label>
            </div>
          </div>

          {/* Row 3: Service + Industry */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <div className="relative">
                <select
                  id="serviceOfInterest"
                  name="serviceOfInterest"
                  required
                  value={formData.serviceOfInterest}
                  onChange={(e) =>
                    handleChange("serviceOfInterest", e.target.value)
                  }
                  aria-invalid={Boolean(fieldErrors.serviceOfInterest)}
                  className={selectClass}
                >
                  <option value="">Select a service area...</option>
                  {serviceOptions.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
                <label htmlFor="serviceOfInterest" className={staticTopLabelClass}>
                  SERVICE OF INTEREST{" "}
                  <span className="text-maroon dark:text-amberwarm">*</span>
                </label>
              </div>
              {fieldErrors.serviceOfInterest && (
                <p className="mt-1 text-xs text-maroon dark:text-[#FCA5A5]">
                  {fieldErrors.serviceOfInterest}
                </p>
              )}
            </div>

            <div className="relative">
              <select
                id="industry"
                name="industry"
                value={formData.industry}
                onChange={(e) => handleChange("industry", e.target.value)}
                className={selectClass}
              >
                <option value="">Select an industry...</option>
                {industryOptions.map((sector) => (
                  <option key={sector} value={sector}>
                    {sector}
                  </option>
                ))}
              </select>
              <label htmlFor="industry" className={staticTopLabelClass}>
                INDUSTRY
              </label>
            </div>
          </div>

          {/* Row 4: INR Budget + Preferred Timeline */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="relative">
              <select
                id="budgetRange"
                name="budgetRange"
                value={formData.budgetRange}
                onChange={(e) => handleChange("budgetRange", e.target.value)}
                className={selectClass}
              >
                <option value="">Select INR budget range...</option>
                {siteConfig.budgetRanges.map((range) => (
                  <option key={range} value={range}>
                    {range}
                  </option>
                ))}
              </select>
              <label htmlFor="budgetRange" className={staticTopLabelClass}>
                ESTIMATED BUDGET (INR)
              </label>
            </div>

            <div className="relative">
              <select
                id="preferredTimeline"
                name="preferredTimeline"
                value={formData.preferredTimeline}
                onChange={(e) =>
                  handleChange("preferredTimeline", e.target.value)
                }
                className={selectClass}
              >
                {siteConfig.timelineOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              <label htmlFor="preferredTimeline" className={staticTopLabelClass}>
                PREFERRED TIMELINE
              </label>
            </div>
          </div>

          {/* Row 5: Preferred Contact Method */}
          <div>
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-soft">
              PREFERRED CONTACT METHOD
            </p>
            <div className="grid grid-cols-3 gap-2.5">
              {siteConfig.contactMethodOptions.map((method) => {
                const selected = formData.preferredContactMethod === method;
                return (
                  <button
                    key={method}
                    type="button"
                    onClick={() =>
                      handleChange("preferredContactMethod", method)
                    }
                    aria-pressed={selected}
                    className={`rounded-btn border px-3 py-2 text-xs font-semibold transition-colors ${
                      selected
                        ? "border-maroon bg-maroon text-white"
                        : "border-warm-border bg-cream text-ink-muted hover:border-maroon/45 hover:text-ink"
                    }`}
                  >
                    {method}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Row 6: Project Details */}
          <div>
            <div className="relative">
              <textarea
                id="projectDetails"
                name="projectDetails"
                rows={4}
                required
                placeholder="Project Details"
                value={formData.projectDetails}
                onChange={(e) => handleChange("projectDetails", e.target.value)}
                aria-invalid={Boolean(fieldErrors.projectDetails)}
                className={`${floatingInputClass} resize-y`}
              />
              <label htmlFor="projectDetails" className={floatingLabelClass}>
                PROJECT DETAILS{" "}
                <span className="text-maroon dark:text-amberwarm">*</span>
              </label>
            </div>
            {fieldErrors.projectDetails && (
              <p className="mt-1 text-xs text-maroon dark:text-[#FCA5A5]">
                {fieldErrors.projectDetails}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              disabled={status === "submitting"}
              className="inline-flex items-center justify-center gap-2 rounded-btn bg-maroon px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-maroon-dark hover:shadow-glow disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === "submitting" ? (
                <>
                  <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
                  <span>Submitting Enquiry...</span>
                </>
              ) : (
                <>
                  <span>Submit Enquiry</span>
                  <Send aria-hidden="true" className="h-3.5 w-3.5" />
                </>
              )}
            </button>

            <span className="font-sans text-[11.5px] text-ink-soft">
              Reviewed by {siteConfig.contact.department}
            </span>
          </div>
        </form>
      )}
    </div>
  );
}
