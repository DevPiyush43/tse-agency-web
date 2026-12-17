import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Eyebrow } from "@/components/Eyebrow";
import { DiagnosticTool } from "@/components/DiagnosticTool";

export const metadata: Metadata = {
  title: "Business Health Diagnostic",
  description:
    "Run a 2-minute, 12-question Business Health Diagnostic across Strategy, Technology, Brand Growth, and AI Operations to uncover your biggest bottlenecks.",
};

export default function DiagnosticPage() {
  return (
    <>
      <section className="bg-cream py-12 sm:py-16">
        <div className="container-tse">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Business Health Diagnostic" },
            ]}
          />
          <Eyebrow>2-MINUTE SCORECARD</Eyebrow>
          <h1 className="mt-3 font-serif text-[38px] font-semibold leading-[1.1] text-ink sm:text-[48px]">
            Business Health Diagnostic
          </h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-ink-muted">
            Rate 12 core operational and digital capabilities from 1 to 5 to
            generate your 4-axis radar chart, overall health score, top two
            bottlenecks, and recommended TSE practice path.
          </p>
        </div>
      </section>

      <section className="section-divider bg-peach py-12 sm:py-16">
        <div className="container-tse">
          <DiagnosticTool />
        </div>
      </section>
    </>
  );
}
