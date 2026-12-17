import { Suspense } from "react";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Eyebrow } from "@/components/Eyebrow";
import { BlueprintBuilder } from "@/components/BlueprintBuilder";

export const metadata: Metadata = {
  title: "Project Blueprint Builder",
  description:
    "Interactive 5-step scope and INR estimate builder for TSE Agency's business strategy, software engineering, brand growth, and AI automation practices.",
};

export default function BlueprintPage() {
  return (
    <>
      <section className="bg-cream py-12 sm:py-16">
        <div className="container-tse">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Project Blueprint Builder" },
            ]}
          />
          <Eyebrow>INTERACTIVE SCOPE ENGINE</Eyebrow>
          <h1 className="mt-3 font-serif text-[38px] font-semibold leading-[1.1] text-ink sm:text-[48px]">
            Project Blueprint Builder
          </h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-ink-muted">
            Configure your practice divisions, deliverables, organizational
            scale, and delivery cadence to preview an indicative INR estimate,
            6-stage timeline, and downloadable PDF blueprint.
          </p>
        </div>
      </section>

      <section className="section-divider bg-peach py-12 sm:py-16">
        <div className="container-tse">
          <Suspense
            fallback={
              <div className="card-surface p-8 text-sm text-ink-muted">
                Loading interactive blueprint builder...
              </div>
            }
          >
            <BlueprintBuilder />
          </Suspense>
        </div>
      </section>
    </>
  );
}
