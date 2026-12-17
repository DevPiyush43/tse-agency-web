import type { Metadata } from "next";
import Link from "next/link";
import { Check, UserRound } from "lucide-react";
import { siteConfig } from "@/content/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Eyebrow } from "@/components/Eyebrow";
import { DiscussButton } from "@/components/DiscussButton";

export const metadata: Metadata = {
  title: "About TSE Agency",
  description: siteConfig.about.intro,
};

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-cream py-14 sm:py-20">
        <div className="container-tse">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "About" }]}
          />

          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Eyebrow>{siteConfig.about.eyebrow}</Eyebrow>
              <h1 className="mt-3 font-serif text-[40px] font-semibold leading-[1.1] text-ink sm:text-[50px]">
                {siteConfig.about.title}
              </h1>
              <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-ink-muted">
                {siteConfig.about.intro}
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <DiscussButton
                label="Discuss a Project"
                source="About Page – Header"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="section-divider bg-peach py-16 sm:py-20">
        <div className="container-tse">
          <div className="card-surface p-8 sm:p-10 lg:p-12">
            <Eyebrow dot={false}>FIRM PERSPECTIVE</Eyebrow>
            <h2 className="mt-2 font-serif text-[32px] font-semibold text-ink">
              {siteConfig.about.storyTitle}
            </h2>
            <div className="mt-5 grid gap-6 md:grid-cols-2">
              {siteConfig.about.storyParagraphs.map((para, index) => (
                <p
                  key={index}
                  className="text-[15.5px] leading-relaxed text-ink-muted"
                >
                  {para}
                </p>
              ))}
            </div>

            <div className="mt-8 border-t border-warm-divider pt-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-maroon">
                    CLIENT FOCUS
                  </span>
                  <p className="mt-1 text-sm font-medium text-ink">
                    {siteConfig.company.targetClients}
                  </p>
                </div>
                <Link
                  href="/solutions"
                  className="text-sm font-semibold text-maroon hover:text-maroon-dark"
                >
                  Explore Our 4 Practice Divisions →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-divider bg-cream py-16 sm:py-20">
        <div className="container-tse">
          <Eyebrow>PRINCIPLES</Eyebrow>
          <h2 className="mt-3 font-serif text-[34px] font-semibold text-ink">
            Operating Values
          </h2>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {siteConfig.about.values.map((val, idx) => (
              <div key={val.title} className="card-surface p-7">
                <span className="font-mono text-xs font-semibold text-maroon">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-serif text-[24px] font-semibold text-ink">
                  {val.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-ink-muted">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Approach */}
      <section className="section-divider bg-peach py-16 sm:py-20">
        <div className="container-tse">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow>ENGAGEMENT MODEL</Eyebrow>
              <h2 className="mt-3 font-serif text-[34px] font-semibold leading-tight text-ink">
                {siteConfig.about.approachTitle}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">
                {siteConfig.company.positioning}
              </p>
            </div>
            <div className="lg:col-span-7">
              <div className="card-surface divide-y divide-warm-divider">
                {siteConfig.about.approachPoints.map((point, idx) => (
                  <div key={idx} className="flex items-start gap-4 p-6">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-maroon-tint text-maroon">
                      <Check aria-hidden="true" className="h-3.5 w-3.5" />
                    </span>
                    <p className="text-[15px] leading-relaxed text-ink">
                      {point}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership / Practice Leads Placeholder */}
      <section className="section-divider bg-cream py-16 sm:py-20">
        <div className="container-tse">
          <Eyebrow>LEADERSHIP</Eyebrow>
          <h2 className="mt-3 font-serif text-[34px] font-semibold text-ink">
            Practice Leadership
          </h2>
          <p className="mt-2 max-w-2xl text-[15px] text-ink-muted">
            Senior advisory and engineering leads accountable for delivery
            across TSE Agency divisions.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {siteConfig.about.team.map((member, idx) => (
              <div key={idx} className="card-surface p-7">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-warm-border bg-peach/60 text-maroon">
                  <UserRound aria-hidden="true" className="h-5 w-5" />
                </div>
                <p className="mt-4 font-mono text-[10.5px] uppercase tracking-[0.13em] text-maroon">
                  {member.role}
                </p>
                <h3 className="mt-1.5 font-serif text-[23px] font-semibold text-ink">
                  {member.name}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-ink-muted">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
