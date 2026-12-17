"use client";

import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  Share2,
  Copy,
  CheckCircle2,
  Loader2,
  AlertCircle,
  Users,
  Clock,
  Layers,
} from "lucide-react";
import { solutions } from "@/content/solutions";
import { industries } from "@/content/industries";
import { siteConfig } from "@/content/site";
import {
  blueprintModules,
  businessSizes,
  timelineUrgencies,
  calculateBlueprintEstimate,
  type BusinessSizeId,
  type TimelineUrgencyId,
} from "@/content/pricing";
import { formatINR } from "@/lib/format";
import { downloadBlueprintPdf } from "@/lib/blueprintPdf";
import { AnimatedCounter } from "./EditorialPrimitives";

interface BlueprintState {
  step: number;
  solutionSlugs: string[];
  moduleIds: string[];
  businessSizeId: BusinessSizeId;
  industry: string;
  timelineIndex: number;
  fullName: string;
  workEmail: string;
  phone: string;
  company: string;
  preferredContactMethod: string;
  notes: string;
  emailToOwner: boolean;
}

const DEFAULT_STATE: BlueprintState = {
  step: 1,
  solutionSlugs: ["technology-product-solutions"],
  moduleIds: ["website-platform"],
  businessSizeId: "sme",
  industry: industries[0].name,
  timelineIndex: 1,
  fullName: "",
  workEmail: "",
  phone: "",
  company: "",
  preferredContactMethod: "Email",
  notes: "",
  emailToOwner: true,
};

const STORAGE_KEY = "tse-project-blueprint-v1";

export function BlueprintBuilder() {
  const searchParams = useSearchParams();
  const reduced = useReducedMotion();
  const [state, setState] = useState<BlueprintState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [copiedLink, setCopiedLink] = useState(false);

  // Hydrate from URL share link (?bp=...) or localStorage
  useEffect(() => {
    try {
      const bpParam = searchParams.get("bp");
      if (bpParam) {
        const parsed = JSON.parse(atob(bpParam));
        setState((prev) => ({
          ...prev,
          solutionSlugs: Array.isArray(parsed.s)
            ? parsed.s
            : prev.solutionSlugs,
          moduleIds: Array.isArray(parsed.m) ? parsed.m : prev.moduleIds,
          businessSizeId: parsed.z || prev.businessSizeId,
          industry: parsed.i || prev.industry,
          timelineIndex:
            typeof parsed.t === "number" ? parsed.t : prev.timelineIndex,
        }));
      } else {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const saved = JSON.parse(raw);
          setState((prev) => ({ ...prev, ...saved }));
        }
      }
    } catch {
      // ignore malformed saved state
    } finally {
      setHydrated(true);
    }
  }, [searchParams]);

  // Persist to localStorage
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state, hydrated]);

  const timelineOption =
    timelineUrgencies[state.timelineIndex] ?? timelineUrgencies[1];
  const sizeOption =
    businessSizes.find((s) => s.id === state.businessSizeId) ?? businessSizes[1];

  const estimate = useMemo(
    () =>
      calculateBlueprintEstimate({
        moduleIds: state.moduleIds,
        businessSizeId: state.businessSizeId,
        timelineId: timelineOption.id as TimelineUrgencyId,
        solutionCount: state.solutionSlugs.length,
      }),
    [
      state.moduleIds,
      state.businessSizeId,
      timelineOption.id,
      state.solutionSlugs.length,
    ]
  );

  const selectedSolutionNames = useMemo(
    () =>
      solutions
        .filter((s) => state.solutionSlugs.includes(s.slug))
        .map((s) => s.name),
    [state.solutionSlugs]
  );

  const availableModules = useMemo(
    () =>
      blueprintModules.filter((m) =>
        state.solutionSlugs.includes(m.solutionSlug)
      ),
    [state.solutionSlugs]
  );

  const toggleSolution = (slug: string) => {
    setState((prev) => {
      const exists = prev.solutionSlugs.includes(slug);
      const nextSlugs = exists
        ? prev.solutionSlugs.filter((s) => s !== slug)
        : [...prev.solutionSlugs, slug];
      const allowedModuleIds = blueprintModules
        .filter((m) => nextSlugs.includes(m.solutionSlug))
        .map((m) => m.id);
      const nextModules = prev.moduleIds.filter((id) =>
        allowedModuleIds.includes(id)
      );
      return {
        ...prev,
        solutionSlugs: nextSlugs,
        moduleIds: nextModules,
      };
    });
  };

  const toggleModule = (id: string) => {
    setState((prev) => {
      const exists = prev.moduleIds.includes(id);
      return {
        ...prev,
        moduleIds: exists
          ? prev.moduleIds.filter((m) => m !== id)
          : [...prev.moduleIds, id],
      };
    });
  };

  const shareUrl = useMemo(() => {
    if (typeof window === "undefined") return "";
    try {
      const payload = {
        s: state.solutionSlugs,
        m: state.moduleIds,
        z: state.businessSizeId,
        i: state.industry,
        t: state.timelineIndex,
      };
      const encoded = btoa(JSON.stringify(payload));
      return `${window.location.origin}/blueprint?bp=${encodeURIComponent(encoded)}`;
    } catch {
      return "";
    }
  }, [state]);

  const handleCopyShareLink = async () => {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      // fallback ignored
    }
  };

  const handleDownloadPdf = () => {
    downloadBlueprintPdf({
      clientName: state.fullName || "Prospective Client",
      clientEmail: state.workEmail || siteConfig.contact.email,
      company: state.company,
      industry: state.industry,
      businessSizeLabel: sizeOption.label,
      timelineLabel: timelineOption.label,
      solutions: selectedSolutionNames,
      estimate,
      notes: state.notes,
    });
  };

  const handleSubmitBlueprint = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");

    if (!state.fullName.trim() || !state.workEmail.trim()) {
      setSubmitError("Please enter your full name and email address.");
      return;
    }

    if (!state.emailToOwner) {
      setSubmitted(true);
      return;
    }

    setSubmitting(true);
    try {
      const budgetText = `${formatINR(estimate.minInr)} – ${formatINR(estimate.maxInr)} (Indicative)`;
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          submissionType: "blueprint",
          fullName: state.fullName,
          workEmail: state.workEmail,
          phone: state.phone,
          company: state.company,
          serviceOfInterest:
            selectedSolutionNames.join(", ") || "Multi-Practice Blueprint",
          industry: state.industry,
          budgetRange: budgetText,
          preferredTimeline: timelineOption.label,
          preferredContactMethod: state.preferredContactMethod,
          projectDetails:
            state.notes.trim() ||
            `Blueprint submission for ${selectedSolutionNames.join(", ")} (${estimate.selectedModules.length} modules).`,
          source: "Project Blueprint Builder (/blueprint)",
          extraSummaryRows: [
            ["Business Size", sizeOption.label],
            [
              "Selected Modules",
              estimate.selectedModules.map((m) => m.label).join(", "),
            ],
            ["Estimated Duration", `~${estimate.estimatedWeeks} weeks`],
            [
              "Recommended Roles",
              estimate.recommendedRoles.join(", "),
            ],
            ["Shareable Blueprint Link", shareUrl],
          ],
          website: "",
        }),
      });

      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSubmitError(
          payload.error || "Unable to email your blueprint. Please retry."
        );
        setSubmitting(false);
        return;
      }

      setSubmitted(true);
    } catch {
      setSubmitError("Network error while sending blueprint. Please retry.");
    } finally {
      setSubmitting(false);
    }
  };

  const canAdvance =
    (state.step === 1 && state.solutionSlugs.length > 0) ||
    (state.step === 2 && state.moduleIds.length > 0) ||
    state.step === 3 ||
    state.step === 4;

  return (
    <div className="grid items-start gap-8 lg:grid-cols-12">
      {/* Left 7 Cols: 5-Step Interactive Wizard */}
      <div className="lg:col-span-7">
        {/* Progress Header */}
        <div className="card-surface mb-6 p-5 sm:p-6">
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em]">
            <span className="text-maroon dark:text-amberwarm">
              STEP {state.step} OF 5
            </span>
            <span className="text-ink-soft">
              {
                [
                  "Select Practices",
                  "Capability Modules",
                  "Scale & Sector",
                  "Target Timeline",
                  "Export & Delivery",
                ][state.step - 1]
              }
            </span>
          </div>
          <div className="mt-3 grid grid-cols-5 gap-2">
            {[1, 2, 3, 4, 5].map((s) => (
              <button
                key={s}
                type="button"
                aria-label={`Jump to step ${s}`}
                onClick={() => {
                  if (s < state.step || canAdvance) {
                    setState((prev) => ({ ...prev, step: s }));
                  }
                }}
                className={`h-2 rounded-full transition-colors ${
                  s <= state.step
                    ? "bg-maroon dark:bg-amberwarm"
                    : "bg-warm-border"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="card-surface p-6 sm:p-8">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="submitted"
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6 py-4"
              >
                <div className="flex items-start gap-3.5 rounded-[14px] border border-maroon/25 bg-peach/70 p-6">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-maroon dark:text-amberwarm" />
                  <div>
                    <h2 className="font-serif text-[26px] font-semibold text-ink">
                      Your Project Blueprint Is Ready
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                      {state.emailToOwner
                        ? `Your scope, INR estimate (${formatINR(estimate.minInr)} – ${formatINR(estimate.maxInr)}), and phased timeline have been sent to TSE Agency (${siteConfig.contact.email}).`
                        : "Your indicative blueprint has been compiled and is ready to download or share."}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    className="inline-flex items-center gap-2 rounded-btn bg-maroon px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-maroon-dark"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download Blueprint as PDF</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyShareLink}
                    className="inline-flex items-center gap-2 rounded-btn border border-warm-border bg-cream px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-maroon"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="h-4 w-4 text-maroon dark:text-amberwarm" />
                        <span>Shareable Link Copied</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="h-4 w-4" />
                        <span>Copy Shareable Summary Link</span>
                      </>
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setState((prev) => ({ ...prev, step: 1 }));
                  }}
                  className="text-xs font-semibold text-maroon underline underline-offset-4 dark:text-amberwarm"
                >
                  Adjust blueprint selections
                </button>
              </motion.div>
            ) : (
              <motion.div
                key={`step-${state.step}`}
                initial={reduced ? false : { opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduced ? undefined : { opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
              >
                {/* STEP 1: Pick 1+ Solutions */}
                {state.step === 1 && (
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-maroon dark:text-amberwarm">
                      STEP 01 · PRACTICE DIVISIONS
                    </p>
                    <h2 className="mt-2 font-serif text-[28px] font-semibold text-ink">
                      Which solution areas do you need?
                    </h2>
                    <p className="mt-1.5 text-sm text-ink-muted">
                      Select one or multiple divisions. Multi-practice scopes
                      automatically factor cross-team integration.
                    </p>

                    <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
                      {solutions.map((sol) => {
                        const selected = state.solutionSlugs.includes(sol.slug);
                        return (
                          <button
                            key={sol.slug}
                            type="button"
                            onClick={() => toggleSolution(sol.slug)}
                            aria-pressed={selected}
                            className={`flex flex-col justify-between rounded-[14px] border p-5 text-left transition-all ${
                              selected
                                ? "border-maroon bg-maroon-tint shadow-card"
                                : "border-warm-border bg-cream hover:border-maroon/45"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono text-xs font-semibold text-maroon dark:text-amberwarm">
                                DIVISION {sol.number}
                              </span>
                              <span
                                className={`inline-flex h-5 w-5 items-center justify-center rounded-full border ${
                                  selected
                                    ? "border-maroon bg-maroon text-white"
                                    : "border-warm-border"
                                }`}
                              >
                                {selected && <Check className="h-3 w-3" />}
                              </span>
                            </div>
                            <h3 className="mt-3 font-serif text-[20px] font-semibold leading-snug text-ink">
                              {sol.name}
                            </h3>
                            <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                              {sol.shortDescription}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* STEP 2: Pick Capability Chips inside selected solutions */}
                {state.step === 2 && (
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-maroon dark:text-amberwarm">
                      STEP 02 · CAPABILITY MODULES
                    </p>
                    <h2 className="mt-2 font-serif text-[28px] font-semibold text-ink">
                      What deliverables do you need inside each?
                    </h2>
                    <p className="mt-1.5 text-sm text-ink-muted">
                      Toggle the specific deliverables to include in your INR
                      estimate and delivery roadmap.
                    </p>

                    <div className="mt-6 space-y-6">
                      {solutions
                        .filter((s) => state.solutionSlugs.includes(s.slug))
                        .map((sol) => {
                          const mods = availableModules.filter(
                            (m) => m.solutionSlug === sol.slug
                          );
                          return (
                            <div key={sol.slug}>
                              <p className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
                                {sol.number} · {sol.name}
                              </p>
                              <div className="grid gap-2.5 sm:grid-cols-2">
                                {mods.map((mod) => {
                                  const active = state.moduleIds.includes(
                                    mod.id
                                  );
                                  return (
                                    <button
                                      key={mod.id}
                                      type="button"
                                      onClick={() => toggleModule(mod.id)}
                                      aria-pressed={active}
                                      className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition-all ${
                                        active
                                          ? "border-maroon bg-maroon-tint"
                                          : "border-warm-border bg-cream hover:border-maroon/40"
                                      }`}
                                    >
                                      <span
                                        className={`mt-0.5 inline-flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded border ${
                                          active
                                            ? "border-maroon bg-maroon text-white"
                                            : "border-warm-border bg-cream-card"
                                        }`}
                                      >
                                        {active && (
                                          <Check className="h-3 w-3" />
                                        )}
                                      </span>
                                      <div>
                                        <p className="text-sm font-semibold text-ink">
                                          {mod.label}
                                        </p>
                                        <p className="mt-0.5 text-xs text-ink-muted">
                                          {mod.description}
                                        </p>
                                      </div>
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })}
                    </div>
                  </div>
                )}

                {/* STEP 3: Business Size & Industry */}
                {state.step === 3 && (
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-maroon dark:text-amberwarm">
                      STEP 03 · SCALE &amp; SECTOR
                    </p>
                    <h2 className="mt-2 font-serif text-[28px] font-semibold text-ink">
                      Organization size &amp; industry context
                    </h2>

                    <div className="mt-6 space-y-6">
                      <div>
                        <p className="mb-2.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-soft">
                          BUSINESS SIZE
                        </p>
                        <div className="grid gap-3">
                          {businessSizes.map((sz) => {
                            const selected = state.businessSizeId === sz.id;
                            return (
                              <button
                                key={sz.id}
                                type="button"
                                onClick={() =>
                                  setState((prev) => ({
                                    ...prev,
                                    businessSizeId: sz.id,
                                  }))
                                }
                                aria-pressed={selected}
                                className={`flex items-center justify-between gap-4 rounded-xl border p-4 text-left transition-all ${
                                  selected
                                    ? "border-maroon bg-maroon-tint"
                                    : "border-warm-border bg-cream hover:border-maroon/40"
                                }`}
                              >
                                <div>
                                  <p className="text-sm font-semibold text-ink">
                                    {sz.label}
                                  </p>
                                  <p className="mt-0.5 text-xs text-ink-muted">
                                    {sz.description}
                                  </p>
                                </div>
                                <span
                                  className={`h-4 w-4 rounded-full border-2 ${
                                    selected
                                      ? "border-maroon bg-maroon"
                                      : "border-warm-border"
                                  }`}
                                />
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="bp-industry"
                          className="mb-2 block font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-soft"
                        >
                          INDUSTRY SECTOR
                        </label>
                        <select
                          id="bp-industry"
                          value={state.industry}
                          onChange={(e) =>
                            setState((prev) => ({
                              ...prev,
                              industry: e.target.value,
                            }))
                          }
                          className="w-full rounded-[10px] border border-warm-border bg-cream px-3.5 py-3 text-sm text-ink focus:border-maroon focus:outline-none"
                        >
                          {industries.map((ind) => (
                            <option key={ind.slug} value={ind.name}>
                              {ind.name}
                            </option>
                          ))}
                          <option value="Other / Cross-Industry">
                            Other / Cross-Industry
                          </option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 4: Timeline Slider */}
                {state.step === 4 && (
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-maroon dark:text-amberwarm">
                      STEP 04 · DELIVERY PACE
                    </p>
                    <h2 className="mt-2 font-serif text-[28px] font-semibold text-ink">
                      Preferred rollout timeline
                    </h2>
                    <p className="mt-1.5 text-sm text-ink-muted">
                      Slide to balance delivery speed against phased rollout
                      cost multipliers.
                    </p>

                    <div className="mt-8 rounded-[14px] border border-warm-border bg-cream p-6">
                      <div className="flex items-center justify-between">
                        <span className="font-serif text-[24px] font-semibold text-ink">
                          {timelineOption.label}
                        </span>
                        <span className="font-mono text-xs text-maroon dark:text-amberwarm">
                          ~{estimate.estimatedWeeks} weeks
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-ink-muted">
                        {timelineOption.subtitle}
                      </p>

                      <input
                        type="range"
                        min={0}
                        max={timelineUrgencies.length - 1}
                        step={1}
                        aria-label="Target timeline slider"
                        value={state.timelineIndex}
                        onChange={(e) =>
                          setState((prev) => ({
                            ...prev,
                            timelineIndex: Number(e.target.value),
                          }))
                        }
                        className="mt-6 w-full accent-maroon"
                      />

                      <div className="mt-2 flex justify-between font-mono text-[10px] uppercase tracking-[0.1em] text-ink-soft">
                        {timelineUrgencies.map((t, idx) => (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() =>
                              setState((prev) => ({
                                ...prev,
                                timelineIndex: idx,
                              }))
                            }
                            className={
                              idx === state.timelineIndex
                                ? "font-semibold text-maroon dark:text-amberwarm"
                                : ""
                            }
                          >
                            {t.label.split(" ")[0]}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 5: Contact & Send Blueprint */}
                {state.step === 5 && (
                  <form onSubmit={handleSubmitBlueprint} className="space-y-4">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-maroon dark:text-amberwarm">
                      STEP 05 · FINALIZE &amp; EXPORT
                    </p>
                    <h2 className="font-serif text-[28px] font-semibold text-ink">
                      Receive &amp; download your Blueprint
                    </h2>

                    {submitError && (
                      <div
                        role="alert"
                        className="flex items-center gap-2 rounded-lg border border-maroon/35 bg-maroon-tint px-4 py-3 text-sm text-maroon dark:text-[#FCA5A5]"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="bp-name"
                          className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.12em] text-ink-soft"
                        >
                          FULL NAME *
                        </label>
                        <input
                          id="bp-name"
                          type="text"
                          required
                          value={state.fullName}
                          onChange={(e) =>
                            setState((p) => ({ ...p, fullName: e.target.value }))
                          }
                          placeholder="Your name"
                          className="w-full rounded-[10px] border border-warm-border bg-cream px-3.5 py-2.5 text-sm text-ink focus:border-maroon focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="bp-email"
                          className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.12em] text-ink-soft"
                        >
                          WORK EMAIL *
                        </label>
                        <input
                          id="bp-email"
                          type="email"
                          required
                          value={state.workEmail}
                          onChange={(e) =>
                            setState((p) => ({
                              ...p,
                              workEmail: e.target.value,
                            }))
                          }
                          placeholder="name@company.com"
                          className="w-full rounded-[10px] border border-warm-border bg-cream px-3.5 py-2.5 text-sm text-ink focus:border-maroon focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="bp-phone"
                          className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.12em] text-ink-soft"
                        >
                          PHONE / WHATSAPP
                        </label>
                        <input
                          id="bp-phone"
                          type="tel"
                          value={state.phone}
                          onChange={(e) =>
                            setState((p) => ({ ...p, phone: e.target.value }))
                          }
                          placeholder="+91 98765 43210"
                          className="w-full rounded-[10px] border border-warm-border bg-cream px-3.5 py-2.5 text-sm text-ink focus:border-maroon focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="bp-company"
                          className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.12em] text-ink-soft"
                        >
                          COMPANY
                        </label>
                        <input
                          id="bp-company"
                          type="text"
                          value={state.company}
                          onChange={(e) =>
                            setState((p) => ({ ...p, company: e.target.value }))
                          }
                          placeholder="Company name"
                          className="w-full rounded-[10px] border border-warm-border bg-cream px-3.5 py-2.5 text-sm text-ink focus:border-maroon focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="bp-notes"
                        className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.12em] text-ink-soft"
                      >
                        ADDITIONAL CONTEXT (OPTIONAL)
                      </label>
                      <textarea
                        id="bp-notes"
                        rows={3}
                        value={state.notes}
                        onChange={(e) =>
                          setState((p) => ({ ...p, notes: e.target.value }))
                        }
                        placeholder="Key goals, existing systems, or discovery questions..."
                        className="w-full rounded-[10px] border border-warm-border bg-cream px-3.5 py-2.5 text-sm text-ink focus:border-maroon focus:outline-none"
                      />
                    </div>

                    <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-warm-border bg-peach/60 p-3.5 text-xs text-ink">
                      <input
                        type="checkbox"
                        checked={state.emailToOwner}
                        onChange={(e) =>
                          setState((p) => ({
                            ...p,
                            emailToOwner: e.target.checked,
                          }))
                        }
                        className="mt-0.5 accent-maroon"
                      />
                      <span>
                        Email this full blueprint and INR estimate directly to
                        TSE Agency ({siteConfig.contact.email}) for a tailored
                        discovery review.
                      </span>
                    </label>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() =>
                          setState((prev) => ({ ...prev, step: 4 }))
                        }
                        className="inline-flex items-center gap-1.5 rounded-btn border border-warm-border px-4 py-2.5 text-sm font-semibold text-ink hover:border-maroon"
                      >
                        <ChevronLeft className="h-4 w-4" />
                        <span>Back</span>
                      </button>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center gap-2 rounded-btn bg-maroon px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-maroon-dark disabled:opacity-70"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            <span>Generating Blueprint...</span>
                          </>
                        ) : (
                          <span>
                            {state.emailToOwner
                              ? "Submit Blueprint & Unlock PDF →"
                              : "Generate Blueprint PDF →"}
                          </span>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Wizard Navigation Footer (Steps 1-4) */}
          {!submitted && state.step < 5 && (
            <div className="mt-8 flex items-center justify-between border-t border-warm-divider pt-5">
              <button
                type="button"
                disabled={state.step === 1}
                onClick={() =>
                  setState((prev) => ({
                    ...prev,
                    step: Math.max(1, prev.step - 1),
                  }))
                }
                className="inline-flex items-center gap-1.5 rounded-btn border border-warm-border bg-cream px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-maroon disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Back</span>
              </button>

              <button
                type="button"
                disabled={!canAdvance}
                onClick={() =>
                  setState((prev) => ({
                    ...prev,
                    step: Math.min(5, prev.step + 1),
                  }))
                }
                className="inline-flex items-center gap-1.5 rounded-btn bg-maroon px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-maroon-dark disabled:opacity-45"
              >
                <span>Continue</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Right 5 Cols: Sticky Live Blueprint Summary */}
      <aside className="lg:sticky lg:top-24 lg:col-span-5">
        <div className="card-surface overflow-hidden">
          <div className="border-b border-warm-divider bg-peach/75 px-6 py-4">
            <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.15em] text-maroon dark:text-amberwarm">
              ● BLUEPRINT SUMMARY
            </p>
            <p className="mt-0.5 text-xs text-ink-muted">
              Live scope, INR investment &amp; 6-stage delivery cadence
            </p>
          </div>

          <div className="space-y-6 p-6">
            {/* INR Range */}
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">
                ESTIMATED INVESTMENT RANGE (INR)
              </p>
              <div className="mt-1.5 font-serif text-[30px] font-semibold leading-tight text-ink sm:text-[34px]">
                <AnimatedCounter value={estimate.minInr} formatter={formatINR} />{" "}
                <span className="text-ink-soft">–</span>{" "}
                <AnimatedCounter value={estimate.maxInr} formatter={formatINR} />
              </div>
              <p className="mt-1.5 font-mono text-[10.5px] text-maroon dark:text-amberwarm">
                Indicative estimate, final quote after discovery call.
              </p>
            </div>

            {/* Duration & Module Count */}
            <div className="grid grid-cols-2 gap-3 border-y border-warm-divider py-4">
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-maroon dark:text-amberwarm" />
                <div>
                  <p className="font-mono text-[9.5px] uppercase text-ink-soft">
                    DURATION
                  </p>
                  <p className="text-sm font-semibold text-ink">
                    ~<AnimatedCounter value={estimate.estimatedWeeks} /> weeks
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Layers className="h-4 w-4 text-maroon dark:text-amberwarm" />
                <div>
                  <p className="font-mono text-[9.5px] uppercase text-ink-soft">
                    MODULES
                  </p>
                  <p className="text-sm font-semibold text-ink">
                    {estimate.selectedModules.length} selected
                  </p>
                </div>
              </div>
            </div>

            {/* Mini 6-Stage Delivery Timeline */}
            <div>
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">
                6-STAGE DELIVERY TIMELINE
              </p>
              <div className="space-y-2">
                {estimate.stageTimeline.map((st) => {
                  const pct =
                    estimate.estimatedWeeks > 0
                      ? Math.min(
                          100,
                          Math.round((st.weeks / estimate.estimatedWeeks) * 260)
                        )
                      : 0;
                  return (
                    <div key={st.stage} className="space-y-1">
                      <div className="flex justify-between font-mono text-[10.5px]">
                        <span className="text-ink">
                          {st.stage} · {st.title}
                        </span>
                        <span className="text-ink-soft">{st.weeks}w</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-cream-subtle">
                        <div
                          className="h-full rounded-full bg-maroon transition-all duration-300 dark:bg-amberwarm"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Recommended Team Roles */}
            <div>
              <p className="mb-2 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">
                <Users className="h-3.5 w-3.5 text-maroon dark:text-amberwarm" />
                <span>RECOMMENDED TEAM ROLES</span>
              </p>
              {estimate.recommendedRoles.length > 0 ? (
                <div className="flex flex-wrap gap-1.5">
                  {estimate.recommendedRoles.map((role) => (
                    <span
                      key={role}
                      className="rounded-md border border-warm-border bg-cream px-2.5 py-1 text-[11.5px] font-medium text-ink"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-ink-soft">
                  Select at least one module to see recommended specialists.
                </p>
              )}
            </div>

            {/* Quick actions inside summary */}
            <div className="flex flex-wrap gap-2 border-t border-warm-divider pt-4">
              <button
                type="button"
                disabled={estimate.selectedModules.length === 0}
                onClick={handleDownloadPdf}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-btn border border-warm-border bg-cream px-3 py-2 text-xs font-semibold text-ink transition-colors hover:border-maroon disabled:opacity-45"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Preview PDF</span>
              </button>
              <button
                type="button"
                onClick={handleCopyShareLink}
                className="inline-flex items-center justify-center gap-1.5 rounded-btn border border-warm-border bg-cream px-3 py-2 text-xs font-semibold text-ink transition-colors hover:border-maroon"
              >
                <Copy className="h-3.5 w-3.5" />
                <span>{copiedLink ? "Copied" : "Share Link"}</span>
              </button>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
