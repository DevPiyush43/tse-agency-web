"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
} from "recharts";
import {
  AlertTriangle,
  ArrowRight,
  ChevronLeft,
  CheckCircle2,
  Mail,
  Loader2,
  RotateCcw,
} from "lucide-react";
import {
  diagnosticQuestions,
  diagnosticAxes,
  scaleLabels,
  computeDiagnosticResult,
} from "@/content/diagnostic";
import { siteConfig } from "@/content/site";
import { AnimatedCounter } from "./EditorialPrimitives";

export function DiagnosticTool() {
  const reduced = useReducedMotion();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [completed, setCompleted] = useState(false);

  // Optional email report state
  const [reportName, setReportName] = useState("");
  const [reportEmail, setReportEmail] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [sendError, setSendError] = useState("");

  const currentQuestion = diagnosticQuestions[currentIdx];
  const currentAxis = diagnosticAxes.find(
    (a) => a.id === currentQuestion?.axis
  );

  const result = useMemo(() => computeDiagnosticResult(answers), [answers]);

  const handleSelectScore = (val: number) => {
    const qId = currentQuestion.id;
    setAnswers((prev) => ({ ...prev, [qId]: val }));

    if (currentIdx < diagnosticQuestions.length - 1) {
      setTimeout(() => setCurrentIdx((i) => i + 1), 160);
    } else {
      setTimeout(() => setCompleted(true), 180);
    }
  };

  const handleEmailReport = async (e: React.FormEvent) => {
    e.preventDefault();
    setSendError("");

    if (!reportName.trim() || !reportEmail.trim()) {
      setSendError("Please enter your name and email address.");
      return;
    }

    setSending(true);
    try {
      const answerSummary = diagnosticQuestions
        .map((q) => `${q.theme}: ${answers[q.id] ?? 3}/5`)
        .join("\n");

      const topRec = result.recommendedSolutions[0]?.solutionName || "Advisory";

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          submissionType: "diagnostic",
          fullName: reportName,
          workEmail: reportEmail,
          serviceOfInterest: topRec,
          projectDetails: `Business Health Diagnostic Score: ${result.overallScore}/100 (${result.maturityLabel}). Top Gaps: ${result.biggestGaps.map((g) => g.headline).join(" & ")}.`,
          source: "Business Health Diagnostic (/diagnostic)",
          extraSummaryRows: [
            ["Overall Health Score", `${result.overallScore} / 100`],
            [
              "Axis Breakdown",
              result.axisScores
                .map((a) => `${a.label}: ${a.score}/100`)
                .join(" | "),
            ],
            [
              "Biggest 2 Gaps",
              result.biggestGaps
                .map((g, i) => `${i + 1}. ${g.headline} (Score ${g.score}/5)`)
                .join(" | "),
            ],
            [
              "Recommended Practice(s)",
              result.recommendedSolutions
                .map((r) => r.solutionName)
                .join(", "),
            ],
            ["Question Answers (1–5)", answerSummary],
          ],
          website: "",
        }),
      });

      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSendError(
          payload.error || "Unable to send report right now. Please retry."
        );
        setSending(false);
        return;
      }

      setSent(true);
    } catch {
      setSendError("Network error while sending report. Please retry.");
    } finally {
      setSending(false);
    }
  };

  const resetDiagnostic = () => {
    setAnswers({});
    setCurrentIdx(0);
    setCompleted(false);
    setSent(false);
    setSendError("");
  };

  if (completed) {
    const radarData = result.axisScores.map((a) => ({
      axis: a.shortLabel,
      score: a.score,
      fullMark: 100,
    }));

    return (
      <div className="space-y-8">
        {/* Top Score + Radar Grid */}
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Score & Radar */}
          <div className="card-surface p-6 sm:p-8 lg:col-span-6">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.15em] text-maroon dark:text-amberwarm">
              ● DIAGNOSTIC SCORECARD
            </p>
            <div className="mt-3 flex flex-wrap items-baseline gap-3">
              <span className="font-serif text-[52px] font-semibold leading-none text-ink">
                <AnimatedCounter value={result.overallScore} />
              </span>
              <span className="font-mono text-sm text-ink-soft">/ 100</span>
              <span className="rounded-md border border-warm-border bg-peach/70 px-2.5 py-1 font-mono text-[10.5px] font-medium text-maroon dark:text-amberwarm">
                {result.maturityLabel}
              </span>
            </div>

            <div className="mt-6 h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="74%" data={radarData}>
                  <PolarGrid stroke="var(--border-card)" />
                  <PolarAngleAxis
                    dataKey="axis"
                    tick={{
                      fill: "var(--text-primary)",
                      fontSize: 12,
                      fontFamily: "var(--font-jetbrains-mono)",
                    }}
                  />
                  <PolarRadiusAxis
                    angle={30}
                    domain={[0, 100]}
                    tick={{ fill: "var(--text-soft)", fontSize: 10 }}
                  />
                  <Radar
                    name="Health Score"
                    dataKey="score"
                    stroke="var(--accent-maroon)"
                    fill="var(--accent-maroon)"
                    fillOpacity={0.28}
                    isAnimationActive={!reduced}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* Axis Scores Row */}
            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-warm-divider pt-4">
              {result.axisScores.map((a) => (
                <div
                  key={a.axis}
                  className="rounded-lg border border-warm-border bg-cream px-3 py-2"
                >
                  <p className="font-mono text-[9.5px] uppercase text-ink-soft">
                    {a.label}
                  </p>
                  <p className="mt-0.5 font-serif text-xl font-semibold text-ink">
                    {a.score}
                    <span className="text-xs font-normal text-ink-soft">
                      /100
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Biggest 2 Gaps + Recommended Practice Paths */}
          <div className="space-y-6 lg:col-span-6">
            <div className="card-surface p-6 sm:p-8">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.15em] text-maroon dark:text-amberwarm">
                ● TOP 2 PRIORITY GAPS
              </p>
              <h2 className="mt-2 font-serif text-[28px] font-semibold text-ink">
                Where Performance Is Constrained
              </h2>

              <div className="mt-5 space-y-4">
                {result.biggestGaps.map((gap, idx) => (
                  <div
                    key={gap.questionId}
                    className="rounded-xl border border-warm-border bg-cream p-5"
                  >
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-maroon dark:text-amberwarm" />
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-maroon dark:text-amberwarm">
                            GAP 0{idx + 1} · {gap.axisLabel}
                          </span>
                          <span className="font-mono text-[10px] text-ink-soft">
                            (Rated {gap.score}/5)
                          </span>
                        </div>
                        <h3 className="mt-1 font-serif text-[20px] font-semibold text-ink">
                          {gap.headline}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                          {gap.advice}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card-surface p-6 sm:p-8">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.15em] text-maroon dark:text-amberwarm">
                RECOMMENDED SOLUTION PATHS
              </p>
              <div className="mt-4 space-y-3">
                {result.recommendedSolutions.map((rec) => (
                  <div
                    key={rec.axis}
                    className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-warm-border bg-peach/65 p-4"
                  >
                    <div>
                      <p className="font-mono text-[10px] text-ink-soft">
                        {rec.label} ({rec.score}/100)
                      </p>
                      <h3 className="font-serif text-[20px] font-semibold text-ink">
                        {rec.solutionName}
                      </h3>
                    </div>
                    <Link
                      href={`/solutions/${rec.solutionSlug}`}
                      className="inline-flex items-center gap-1.5 rounded-btn bg-maroon px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-maroon-dark"
                    >
                      <span>Start with this practice</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Optional Step: Email Me My Report */}
        <div className="card-surface p-6 sm:p-8">
          {sent ? (
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 text-maroon dark:text-amberwarm" />
                <div>
                  <h3 className="font-serif text-[22px] font-semibold text-ink">
                    Diagnostic Report Sent
                  </h3>
                  <p className="mt-1 text-sm text-ink-muted">
                    Your scorecard ({result.overallScore}/100), gap analysis, and
                    recommended division have been submitted to TSE Agency (
                    {siteConfig.contact.email}).
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={resetDiagnostic}
                className="inline-flex items-center gap-1.5 rounded-btn border border-warm-border px-4 py-2 text-xs font-semibold text-ink hover:border-maroon"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Retake Diagnostic</span>
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleEmailReport}
              className="grid items-end gap-4 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-maroon dark:text-amberwarm">
                  OPTIONAL · RECEIVE FULL REPORT
                </p>
                <h3 className="mt-1 font-serif text-[24px] font-semibold text-ink">
                  Email me my report
                </h3>
                <p className="mt-1 text-xs text-ink-muted">
                  Get a practice lead review of your score and priority roadmap.
                </p>
              </div>

              <div className="lg:col-span-3">
                <label
                  htmlFor="diag-name"
                  className="mb-1 block font-mono text-[10px] uppercase text-ink-soft"
                >
                  NAME
                </label>
                <input
                  id="diag-name"
                  type="text"
                  required
                  value={reportName}
                  onChange={(e) => setReportName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-[8px] border border-warm-border bg-cream px-3.5 py-2.5 text-sm text-ink focus:border-maroon focus:outline-none"
                />
              </div>

              <div className="lg:col-span-3">
                <label
                  htmlFor="diag-email"
                  className="mb-1 block font-mono text-[10px] uppercase text-ink-soft"
                >
                  WORK EMAIL
                </label>
                <input
                  id="diag-email"
                  type="email"
                  required
                  value={reportEmail}
                  onChange={(e) => setReportEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full rounded-[8px] border border-warm-border bg-cream px-3.5 py-2.5 text-sm text-ink focus:border-maroon focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-2 lg:col-span-2">
                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-btn bg-maroon px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-maroon-dark disabled:opacity-70"
                >
                  {sending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Mail className="h-4 w-4" />
                  )}
                  <span>{sending ? "Sending..." : "Send Report"}</span>
                </button>
              </div>

              {sendError && (
                <p className="text-xs text-maroon dark:text-[#FCA5A5] lg:col-span-12">
                  {sendError}
                </p>
              )}
            </form>
          )}
        </div>

        <div className="text-center">
          <button
            type="button"
            onClick={resetDiagnostic}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted hover:text-maroon dark:hover:text-amberwarm"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Restart 12-Question Diagnostic</span>
          </button>
        </div>
      </div>
    );
  }

  const progressPct = Math.round(
    ((currentIdx + 1) / diagnosticQuestions.length) * 100
  );

  return (
    <div className="mx-auto max-w-2xl">
      {/* Progress Bar */}
      <div className="mb-6 card-surface p-5">
        <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em]">
          <span className="text-maroon dark:text-amberwarm">
            QUESTION {currentIdx + 1} OF {diagnosticQuestions.length}
          </span>
          <span className="text-ink-soft">{currentAxis?.label}</span>
        </div>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-cream-subtle">
          <div
            className="h-full rounded-full bg-maroon transition-all duration-300 dark:bg-amberwarm"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Swipe / Tap Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion.id}
          drag={reduced ? false : "x"}
          dragConstraints={{ left: 0, right: 0 }}
          onDragEnd={(_, info) => {
            if (info.offset.x > 60 && currentIdx > 0) {
              setCurrentIdx((i) => i - 1);
            }
          }}
          initial={reduced ? false : { opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reduced ? undefined : { opacity: 0, x: -16 }}
          transition={{ duration: 0.2 }}
          className="card-surface p-7 sm:p-10"
        >
          <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-maroon dark:text-amberwarm">
            THEME · {currentQuestion.theme}
          </p>
          <h2 className="mt-3 font-serif text-[26px] font-semibold leading-snug text-ink sm:text-[30px]">
            {currentQuestion.question}
          </h2>

          {/* 1–5 Tap Scale */}
          <div className="mt-8 grid grid-cols-5 gap-2.5 sm:gap-3">
            {scaleLabels.map((opt) => {
              const selected = answers[currentQuestion.id] === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => handleSelectScore(opt.value)}
                  aria-pressed={selected}
                  className={`flex flex-col items-center justify-center rounded-xl border px-2 py-4 text-center transition-all ${
                    selected
                      ? "border-maroon bg-maroon text-white shadow-glow"
                      : "border-warm-border bg-cream text-ink hover:border-maroon/55 hover:bg-maroon-tint"
                  }`}
                >
                  <span className="font-serif text-2xl font-semibold">
                    {opt.value}
                  </span>
                  <span
                    className={`mt-1 font-mono text-[9.5px] leading-tight ${
                      selected ? "text-white/90" : "text-ink-soft"
                    }`}
                  >
                    {opt.label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex justify-between font-mono text-[10px] text-ink-soft">
            <span>1 = {currentQuestion.lowAnchor}</span>
            <span className="text-right">5 = {currentQuestion.highAnchor}</span>
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-warm-divider pt-5">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted hover:text-ink disabled:opacity-35"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Previous Question</span>
            </button>

            {answers[currentQuestion.id] &&
              currentIdx === diagnosticQuestions.length - 1 && (
                <button
                  type="button"
                  onClick={() => setCompleted(true)}
                  className="inline-flex items-center gap-1.5 rounded-btn bg-maroon px-4 py-2 text-xs font-semibold text-white"
                >
                  <span>View Results</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
