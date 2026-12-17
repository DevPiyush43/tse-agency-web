"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/content/site";
import { Eyebrow } from "./Eyebrow";

export function ProcessTimeline() {
  const reduced = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      id="process"
      className="section-divider scroll-mt-20 bg-peach py-16 sm:py-24"
    >
      <div className="container-tse">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Sticky Left Overview */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <Eyebrow>OUR METHODOLOGY</Eyebrow>
            <h2 className="mt-3 font-serif text-[34px] font-semibold leading-tight text-ink sm:text-[42px]">
              Six-Stage Delivery Framework
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-ink-muted">
              Every advisory and technology mandate follows a disciplined
              progression from commercial diagnosis to production evolution.
            </p>

            {/* Stage Indicator Bar */}
            <div className="mt-7 rounded-[14px] border border-warm-border bg-cream-card p-5">
              <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-soft">
                <span>ACTIVE PHASE</span>
                <span className="text-maroon dark:text-amberwarm">
                  STAGE {siteConfig.processStages[activeStep].step} / 06
                </span>
              </div>
              <p className="mt-2 font-serif text-[22px] font-semibold text-ink">
                {siteConfig.processStages[activeStep].title}
              </p>
              <p className="mt-1 text-xs text-ink-muted">
                {siteConfig.processStages[activeStep].subtitle}
              </p>
              <div className="mt-4 grid grid-cols-6 gap-1.5">
                {siteConfig.processStages.map((stage, idx) => (
                  <div
                    key={stage.step}
                    className={`h-1.5 rounded-full transition-colors duration-300 ${
                      idx <= activeStep
                        ? "bg-maroon dark:bg-amberwarm"
                        : "bg-warm-border"
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                href="/blueprint"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-maroon hover:text-maroon-dark dark:text-amberwarm"
              >
                <span>Estimate Stage Timeline in Blueprint</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          {/* Right Scroll-Driven Stage Cards */}
          <div className="space-y-5 lg:col-span-7">
            {siteConfig.processStages.map((stage, idx) => (
              <motion.div
                key={stage.step}
                initial={reduced ? false : { opacity: 0, x: 14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.55 }}
                onViewportEnter={() => setActiveStep(idx)}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className={`card-surface p-6 transition-all duration-300 sm:p-7 ${
                  activeStep === idx
                    ? "border-maroon/50 shadow-card-hover"
                    : "opacity-90"
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs font-semibold tracking-[0.14em] text-maroon dark:text-amberwarm">
                    STAGE {stage.step}
                  </span>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-soft">
                    {stage.subtitle}
                  </span>
                </div>
                <h3 className="mt-2.5 font-serif text-[26px] font-semibold text-ink">
                  {stage.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">
                  {stage.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
