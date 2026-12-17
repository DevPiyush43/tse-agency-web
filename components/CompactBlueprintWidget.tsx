"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Check, Calculator, ArrowRight } from "lucide-react";
import {
  blueprintModules,
  calculateBlueprintEstimate,
} from "@/content/pricing";
import { formatINR } from "@/lib/format";
import { AnimatedCounter } from "./EditorialPrimitives";

export function CompactBlueprintWidget({
  solutionSlug,
  solutionName,
}: {
  solutionSlug: string;
  solutionName: string;
}) {
  const modules = useMemo(
    () => blueprintModules.filter((m) => m.solutionSlug === solutionSlug),
    [solutionSlug]
  );

  const [selectedIds, setSelectedIds] = useState<string[]>(() =>
    modules.length > 0 ? [modules[0].id] : []
  );

  const estimate = useMemo(
    () =>
      calculateBlueprintEstimate({
        moduleIds: selectedIds,
        businessSizeId: "sme",
        timelineId: "1-3-months",
        solutionCount: 1,
      }),
    [selectedIds]
  );

  const toggle = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const deepLink = useMemo(() => {
    try {
      const payload = btoa(
        JSON.stringify({
          s: [solutionSlug],
          m: selectedIds,
          z: "sme",
          t: 1,
        })
      );
      return `/blueprint?bp=${encodeURIComponent(payload)}`;
    } catch {
      return "/blueprint";
    }
  }, [solutionSlug, selectedIds]);

  return (
    <div className="card-surface overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-warm-divider bg-peach/70 px-6 py-4">
        <div className="flex items-center gap-2">
          <Calculator className="h-4 w-4 text-maroon dark:text-amberwarm" />
          <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-maroon dark:text-amberwarm">
            QUICK SCOPE &amp; INR ESTIMATOR · {solutionName}
          </span>
        </div>
        <span className="font-mono text-[10.5px] text-ink-soft">
          Indicative estimate, final quote after discovery call.
        </span>
      </div>

      <div className="grid items-center gap-6 p-6 md:grid-cols-12">
        <div className="space-y-2.5 md:col-span-7">
          <p className="text-xs font-medium text-ink-muted">
            Toggle deliverables in this division to preview indicative INR range
            &amp; duration:
          </p>
          <div className="flex flex-wrap gap-2">
            {modules.map((mod) => {
              const active = selectedIds.includes(mod.id);
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => toggle(mod.id)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? "border-maroon bg-maroon text-white"
                      : "border-warm-border bg-cream text-ink-muted hover:border-maroon/45 hover:text-ink"
                  }`}
                >
                  {active && <Check className="h-3.5 w-3.5" />}
                  <span>{mod.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-warm-border bg-cream p-5 md:col-span-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-soft">
            INDICATIVE ESTIMATE
          </p>
          <p className="mt-1 font-serif text-[24px] font-semibold text-ink">
            <AnimatedCounter value={estimate.minInr} formatter={formatINR} /> –{" "}
            <AnimatedCounter value={estimate.maxInr} formatter={formatINR} />
          </p>
          <p className="mt-1 font-mono text-xs text-ink-muted">
            Estimated timeline: ~{estimate.estimatedWeeks} weeks
          </p>
          <Link
            href={deepLink}
            className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-btn bg-maroon px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-maroon-dark"
          >
            <span>Open Full 5-Step Blueprint</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
