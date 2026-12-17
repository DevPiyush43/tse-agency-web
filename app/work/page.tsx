import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Eyebrow } from "@/components/Eyebrow";
import { WorkRepository } from "@/components/WorkRepository";

export const metadata: Metadata = {
  title: "Our Work & Selected Engagements",
  description:
    "A structured repository of business solutions, custom technology implementations, and digital platforms delivered by TSE Agency.",
};

export default function WorkPage() {
  return (
    <>
      <section className="bg-cream py-12 sm:py-16">
        <div className="container-tse">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Our Work" }]}
          />

          <Eyebrow>PORTFOLIO</Eyebrow>
          <h1 className="mt-3 font-serif text-[38px] font-semibold leading-[1.1] text-ink sm:text-[48px]">
            Our Work &amp; Selected Engagements
          </h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-ink-muted">
            A structured repository of business solutions, custom technology
            implementations, and digital platforms delivered by TSE Agency.
          </p>
        </div>
      </section>

      <WorkRepository />
    </>
  );
}
