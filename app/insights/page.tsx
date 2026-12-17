import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { insights } from "@/content/insights";
import { formatDateIN } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Eyebrow } from "@/components/Eyebrow";
import { DiscussButton } from "@/components/DiscussButton";
import { SpotlightCard } from "@/components/EditorialPrimitives";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Advisory essays and technical perspectives from TSE Agency on business transformation, software architecture, brand systems, and applied AI operations.",
};

export default function InsightsIndexPage() {
  return (
    <>
      <section className="bg-cream py-14 sm:py-20">
        <div className="container-tse">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Insights" }]}
          />

          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Eyebrow>PERSPECTIVES</Eyebrow>
              <h1 className="mt-3 font-serif text-[40px] font-semibold leading-[1.1] text-ink sm:text-[50px]">
                Insights &amp; Practice Notes
              </h1>
              <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-ink-muted">
                Disciplined commentary on commercial strategy, enterprise
                software design, and operational automation.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <DiscussButton
                label="Discuss a Project"
                source="Insights Index Page"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section-divider bg-peach py-16 sm:py-20">
        <div className="container-tse">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {insights.map((article) => (
              <SpotlightCard key={article.slug} className="p-7">
                <Link
                  href={`/insights/${article.slug}`}
                  className="group flex h-full flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-soft">
                      <span className="text-maroon dark:text-amberwarm">
                        {article.category}
                      </span>
                      <span>{article.readTime}</span>
                    </div>
                    <div className="mt-3 flex items-start justify-between gap-3">
                      <h2 className="font-serif text-[25px] font-semibold leading-snug text-ink transition-colors group-hover:text-maroon dark:group-hover:text-amberwarm">
                        {article.title}
                      </h2>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="mt-1.5 h-4 w-4 shrink-0 text-ink-soft transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-maroon dark:group-hover:text-amberwarm"
                      />
                    </div>
                    <p className="mt-3 text-[14.5px] leading-relaxed text-ink-muted">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-warm-divider pt-4 text-xs">
                    <span className="font-mono text-ink-soft">
                      {formatDateIN(article.date)}
                    </span>
                    <span className="font-semibold text-maroon dark:text-amberwarm">
                      Read Article →
                    </span>
                  </div>
                </Link>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
