import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { solutions } from "@/content/solutions";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Eyebrow } from "@/components/Eyebrow";
import { DiscussButton } from "@/components/DiscussButton";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Explore TSE Agency's four core consultancy and technology divisions: Business Strategy & Transformation, Technology & Product Solutions, Brand, Marketing & Growth, and AI, Automation & Digital Operations.",
};

export default function SolutionsIndexPage() {
  return (
    <>
      <section className="bg-cream py-14 sm:py-20">
        <div className="container-tse">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Solutions" }]}
          />

          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Eyebrow>PRACTICE DIVISIONS</Eyebrow>
              <h1 className="mt-3 font-serif text-[40px] font-semibold leading-[1.1] text-ink sm:text-[50px]">
                Integrated Business &amp; Technology Solutions
              </h1>
              <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-ink-muted">
                Four specialized practice divisions operating under a single
                accountable partnership—aligning commercial diagnostics, software
                engineering, brand growth, and operational automation.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <DiscussButton
                label="Discuss a Project"
                source="Solutions Overview Page"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section-divider bg-peach py-16 sm:py-20">
        <div className="container-tse">
          <div className="grid gap-6 md:grid-cols-2">
            {solutions.map((sol) => (
              <Link
                key={sol.slug}
                href={`/solutions/${sol.slug}`}
                className="card-surface group flex flex-col justify-between p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-maroon/45 hover:shadow-card-hover sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <Eyebrow>DIVISION {sol.number} – CORE SOLUTION</Eyebrow>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 text-ink-soft transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-maroon"
                    />
                  </div>
                  <h2 className="mt-3 font-serif text-[28px] font-semibold leading-snug text-ink transition-colors group-hover:text-maroon">
                    {sol.name}
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">
                    {sol.heroIntro}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-warm-divider pt-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-soft">
                    {sol.services.length} Core Capabilities
                  </span>
                  <span className="text-sm font-semibold text-maroon">
                    Explore Division →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
