import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { industries } from "@/content/industries";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Eyebrow } from "@/components/Eyebrow";
import { DiscussButton } from "@/components/DiscussButton";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Explore TSE Agency's sector practices across Manufacturing & Industrial, Retail & E-commerce, Education & Learning, Startups & Emerging Ventures, Food & Hospitality, Healthcare & Life Sciences, and Professional Services.",
};

export default function IndustriesIndexPage() {
  return (
    <>
      <section className="bg-cream py-14 sm:py-20">
        <div className="container-tse">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Industries" }]}
          />

          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Eyebrow>SECTOR PRACTICES</Eyebrow>
              <h1 className="mt-3 font-serif text-[40px] font-semibold leading-[1.1] text-ink sm:text-[50px]">
                Industries We Advise &amp; Engineer For
              </h1>
              <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-ink-muted">
                Every industry carries distinct regulatory, operational, and
                commercial dynamics. We apply cross-sector engineering rigor to
                solve sector-specific bottlenecks.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <DiscussButton
                label="Discuss a Project"
                source="Industries Overview Page"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section-divider bg-peach py-16 sm:py-20">
        <div className="container-tse">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {industries.map((sector) => (
              <Link
                key={sector.slug}
                href={`/industries/${sector.slug}`}
                className="card-surface group flex flex-col justify-between p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-maroon/45 hover:shadow-card-hover"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <Eyebrow>SECTOR PRACTICE</Eyebrow>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-ink-soft transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-maroon"
                    />
                  </div>
                  <h2 className="mt-3 font-serif text-[25px] font-semibold leading-snug text-ink transition-colors group-hover:text-maroon">
                    {sector.name}
                  </h2>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-ink-muted">
                    {sector.shortDescription}
                  </p>
                </div>

                <div className="mt-6 border-t border-warm-divider pt-4">
                  <span className="text-sm font-semibold text-maroon">
                    Explore Sector Practice →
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
