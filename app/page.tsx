import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  FolderOpen,
  Calculator,
  Activity,
} from "lucide-react";
import { siteConfig } from "@/content/site";
import { solutions } from "@/content/solutions";
import { industries } from "@/content/industries";
import { insights } from "@/content/insights";
import { workItems } from "@/content/work";
import { formatDateIN } from "@/lib/format";
import { Eyebrow } from "@/components/Eyebrow";
import { EnquiryForm } from "@/components/EnquiryForm";
import { DiscussButton } from "@/components/DiscussButton";
import { HeroConstellation } from "@/components/HeroConstellation";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { IndustryMarquee } from "@/components/IndustryMarquee";
import {
  SpotlightCard,
  MagneticWrap,
} from "@/components/EditorialPrimitives";
import { FadeIn } from "@/components/MotionWrapper";

export const metadata: Metadata = {
  title: "TSE Agency – Business & Technology Consultancy & Solutions",
  description: `${siteConfig.company.whatWeAre} ${siteConfig.company.positioning}`,
};

export default function HomePage() {
  const headlineLine1 = siteConfig.hero.headlineDark.split(" ");
  const headlineLine2 = siteConfig.hero.headlineMaroon.split(" ");

  return (
    <>
      {/* 1. HERO SECTION (Editorial-Tech + Constellation) */}
      <section className="relative overflow-hidden bg-cream py-14 sm:py-20 lg:py-24">
        <div className="container-tse">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Hero Left */}
            <div className="lg:col-span-6">
              <Eyebrow className="mb-5">
                MUMBAI, INDIA · BUSINESS &amp; TECHNOLOGY CONSULTANCY
              </Eyebrow>

              <h1 className="font-serif text-[42px] font-semibold leading-[1.08] tracking-[-0.02em] text-ink sm:text-[52px] lg:text-[56px]">
                <span className="inline-flex flex-wrap gap-x-2.5">
                  {headlineLine1.map((word, idx) => (
                    <FadeIn key={`l1-${idx}`} delay={idx * 0.05}>
                      <span>{word}</span>
                    </FadeIn>
                  ))}
                </span>
                <br />
                <span className="inline-flex flex-wrap gap-x-2.5 bg-gradient-to-r from-maroon via-maroon to-amberwarm bg-clip-text text-transparent dark:from-[#E55B60] dark:via-maroon dark:to-amberwarm">
                  {headlineLine2.map((word, idx) => (
                    <FadeIn key={`l2-${idx}`} delay={0.12 + idx * 0.06}>
                      <span>{word}</span>
                    </FadeIn>
                  ))}
                </span>
              </h1>

              <p className="mt-6 text-[16px] leading-relaxed text-ink-muted">
                {siteConfig.company.whatWeAre}
              </p>
              <p className="mt-3.5 text-[16px] leading-relaxed text-ink-muted">
                {siteConfig.company.positioning}
              </p>

              {/* 3 Hero Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <MagneticWrap>
                  <Link
                    href="/solutions"
                    className="inline-flex items-center justify-center gap-2 rounded-btn bg-maroon px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-maroon-dark hover:shadow-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon focus-visible:ring-offset-2"
                  >
                    <span>Explore Our Solutions</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </MagneticWrap>

                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-btn border border-warm-border bg-cream-card px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-maroon hover:text-maroon dark:hover:text-amberwarm"
                >
                  Discuss a Project
                </Link>

                <Link
                  href="/blueprint"
                  className="inline-flex items-center justify-center gap-1.5 rounded-btn border border-maroon/35 bg-maroon-tint px-4 py-3 text-sm font-semibold text-maroon transition-colors hover:bg-maroon hover:text-white dark:text-amberwarm dark:hover:text-white"
                >
                  <Calculator aria-hidden="true" className="h-4 w-4" />
                  <span>Build Your Blueprint</span>
                </Link>
              </div>

              <div className="mt-4">
                <Link
                  href="/diagnostic"
                  className="inline-flex items-center gap-1.5 font-mono text-[11.5px] text-ink-muted transition-colors hover:text-maroon dark:hover:text-amberwarm"
                >
                  <Activity
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-maroon dark:text-amberwarm"
                  />
                  <span>
                    Or run the 2-minute Business Health Diagnostic →
                  </span>
                </Link>
              </div>

              <div className="mt-9 border-t border-warm-divider pt-6">
                <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
                  {siteConfig.hero.stats.map((stat) => (
                    <div key={stat.label} className="font-mono text-[11.5px]">
                      <span className="font-semibold text-maroon dark:text-amberwarm">
                        {stat.label}:
                      </span>{" "}
                      <span className="text-ink-muted">{stat.description}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Hero Right: Interactive Constellation */}
            <FadeIn delay={0.12} className="lg:col-span-6">
              <HeroConstellation />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Marquee Strip of Industries */}
      <IndustryMarquee />

      {/* 2. BENTO-GRID FOR SOLUTIONS */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="container-tse">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Eyebrow>CORE SOLUTIONS</Eyebrow>
              <h2 className="mt-3 font-serif text-[34px] font-semibold leading-tight text-ink sm:text-[40px]">
                Four Integrated Practice Divisions
              </h2>
              <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-ink-muted">
                Accountable advisory, custom product engineering, growth systems,
                and workflow automation under one roof.
              </p>
            </div>
            <Link
              href="/blueprint"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-maroon hover:text-maroon-dark dark:text-amberwarm"
            >
              <span>Estimate Scope in INR</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-12">
            {solutions.map((sol, idx) => {
              // Bento varying spans: 01 = 5 cols, 02 = 7 cols, 03 = 7 cols, 04 = 5 cols
              const spanClass =
                idx === 1 || idx === 2 ? "md:col-span-7" : "md:col-span-5";
              return (
                <div key={sol.slug} className={spanClass}>
                  <SpotlightCard className="h-full p-7">
                    <Link
                      href={`/solutions/${sol.slug}`}
                      className="group flex h-full flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <span className="inline-flex rounded-md border border-warm-border bg-maroon-tint px-2.5 py-1 font-mono text-[11px] font-semibold text-maroon dark:text-amberwarm">
                            DIVISION {sol.number}
                          </span>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="h-4 w-4 text-ink-soft transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-maroon dark:group-hover:text-amberwarm"
                          />
                        </div>
                        <h3 className="mt-4 font-serif text-[26px] font-semibold leading-snug text-ink transition-colors group-hover:text-maroon dark:group-hover:text-amberwarm">
                          {sol.name}
                        </h3>
                        <p className="mt-2.5 text-[14.5px] leading-relaxed text-ink-muted">
                          {sol.heroIntro}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-warm-divider pt-4">
                        <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-soft">
                          {sol.services.length} Core Capabilities
                        </span>
                        <span className="text-xs font-semibold text-maroon dark:text-amberwarm">
                          Explore Division →
                        </span>
                      </div>
                    </Link>
                  </SpotlightCard>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. STICKY SCROLL-DRIVEN 6-STAGE PROCESS */}
      <ProcessTimeline />

      {/* 4. BENTO-GRID FOR INDUSTRIES PREVIEW */}
      <section className="section-divider bg-cream py-16 sm:py-20">
        <div className="container-tse">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Eyebrow>SECTOR PRACTICES</Eyebrow>
              <h2 className="mt-3 font-serif text-[34px] font-semibold leading-tight text-ink sm:text-[40px]">
                Industries We Serve
              </h2>
              <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-ink-muted">
                Domain-grounded consultancy and custom technology systems tailored
                to operational realities across seven core sectors.
              </p>
            </div>
            <Link
              href="/industries"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-maroon hover:text-maroon-dark dark:text-amberwarm"
            >
              <span>All Sector Practices</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-12">
            {industries.map((sector, idx) => {
              const spanClass =
                idx === 0 || idx === 3
                  ? "md:col-span-6"
                  : idx === 1 || idx === 2
                    ? "md:col-span-3"
                    : "md:col-span-4";
              return (
                <div key={sector.slug} className={spanClass}>
                  <SpotlightCard className="h-full p-6">
                    <Link
                      href={`/industries/${sector.slug}`}
                      className="group flex h-full flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="font-serif text-[22px] font-semibold leading-snug text-ink transition-colors group-hover:text-maroon dark:group-hover:text-amberwarm">
                            {sector.name}
                          </h3>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="mt-1 h-4 w-4 shrink-0 text-ink-soft transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-maroon dark:group-hover:text-amberwarm"
                          />
                        </div>
                        <p className="mt-2.5 text-[14px] leading-relaxed text-ink-muted">
                          {sector.shortDescription}
                        </p>
                      </div>
                      <span className="mt-5 inline-flex items-center gap-1 text-[13px] font-semibold text-maroon dark:text-amberwarm">
                        Explore Sector <span aria-hidden="true">&gt;</span>
                      </span>
                    </Link>
                  </SpotlightCard>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. WORK PREVIEW */}
      <section className="section-divider bg-peach py-16 sm:py-20">
        <div className="container-tse">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Eyebrow>PORTFOLIO</Eyebrow>
              <h2 className="mt-3 font-serif text-[34px] font-semibold leading-tight text-ink sm:text-[40px]">
                Selected Work &amp; Engagements
              </h2>
            </div>
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-maroon hover:text-maroon-dark dark:text-amberwarm"
            >
              <span>View Work Repository</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          {workItems.length > 0 ? (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {workItems.slice(0, 3).map((item) => (
                <SpotlightCard key={item.id} className="p-6">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-maroon dark:text-amberwarm">
                    {item.category}
                  </span>
                  <h3 className="mt-2 font-serif text-[22px] font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-ink-soft">
                    {item.client}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {item.summary}
                  </p>
                </SpotlightCard>
              ))}
            </div>
          ) : (
            <div className="mx-auto mt-10 max-w-2xl">
              <SpotlightCard enableTilt={false} className="p-8 text-center sm:p-10">
                <div className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-xl border border-warm-border bg-maroon-tint text-maroon dark:text-amberwarm">
                  <FolderOpen aria-hidden="true" className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-serif text-[26px] font-semibold text-ink">
                  Our Work
                </h3>
                <p className="mx-auto mt-2.5 max-w-md text-[15px] leading-relaxed text-ink">
                  Every engagement begins with a challenge and an opportunity to
                  create something meaningful.
                </p>
                <p className="mx-auto mt-2 max-w-md text-[13.5px] leading-relaxed text-ink-muted">
                  Selected work will be featured as deliverables are published.
                </p>
                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <Link
                    href="/solutions"
                    className="inline-flex items-center gap-2 rounded-btn bg-maroon px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-maroon-dark"
                  >
                    <span>Explore Our Capabilities</span>
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                  <DiscussButton
                    label="Discuss a Project"
                    source="Home Page – Work Preview"
                    variant="secondary"
                  />
                </div>
              </SpotlightCard>
            </div>
          )}
        </div>
      </section>

      {/* 6. INSIGHTS PREVIEW */}
      <section className="section-divider bg-cream py-16 sm:py-20">
        <div className="container-tse">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Eyebrow>PERSPECTIVES</Eyebrow>
              <h2 className="mt-3 font-serif text-[34px] font-semibold leading-tight text-ink sm:text-[40px]">
                Latest Insights
              </h2>
              <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-ink-muted">
                Practical perspectives on business architecture, software
                engineering, and operational automation.
              </p>
            </div>
            <Link
              href="/insights"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-maroon hover:text-maroon-dark dark:text-amberwarm"
            >
              <span>All Insights</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {insights.slice(0, 3).map((article) => (
              <SpotlightCard key={article.slug} className="p-6">
                <Link
                  href={`/insights/${article.slug}`}
                  className="group flex h-full flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-soft">
                      <span className="text-maroon dark:text-amberwarm">
                        {article.category}
                      </span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="mt-3 font-serif text-[22px] font-semibold leading-snug text-ink transition-colors group-hover:text-maroon dark:group-hover:text-amberwarm">
                      {article.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-relaxed text-ink-muted">
                      {article.excerpt}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-warm-divider pt-4 text-xs">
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

      {/* 7. FINAL CTA WITH ENGAGEMENT FORM */}
      <section className="section-divider bg-peach py-16 sm:py-20">
        <div className="container-tse">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <Eyebrow>ENGAGEMENT INITIATION</Eyebrow>
              <h2 className="mt-3 font-serif text-[36px] font-semibold leading-tight text-ink sm:text-[42px]">
                Initiate a Commercial &amp; Technology Discussion
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-ink-muted">
                Share your operational context, current systems, and strategic
                priorities. Our practice leads review every enquiry directly.
              </p>

              <div className="mt-8 rounded-[16px] border border-warm-border bg-cream-card/90 p-6">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-maroon dark:text-amberwarm">
                  DIRECT CONSULTATION DESK
                </p>
                <dl className="mt-4 space-y-2.5 text-sm">
                  <div className="flex justify-between gap-4 border-b border-warm-divider pb-2">
                    <dt className="text-ink-soft">Email</dt>
                    <dd className="text-right font-medium text-ink">
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="hover:text-maroon dark:hover:text-amberwarm"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-warm-divider pb-2">
                    <dt className="text-ink-soft">Phone</dt>
                    <dd className="text-right font-medium text-ink">
                      <a
                        href={siteConfig.contact.phoneHref}
                        className="hover:text-maroon dark:hover:text-amberwarm"
                      >
                        {siteConfig.contact.phonePrimary}
                      </a>
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-warm-divider pb-2">
                    <dt className="text-ink-soft">WhatsApp</dt>
                    <dd className="text-right font-medium text-ink">
                      <a
                        href={siteConfig.contact.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-maroon hover:underline dark:text-amberwarm"
                      >
                        Chat on WhatsApp ↗
                      </a>
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-ink-soft">Location</dt>
                    <dd className="text-right font-medium text-ink">
                      {siteConfig.contact.location}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm
                source="Home Page – Engagement Section"
                eyebrow="ENGAGEMENT INITIATION"
                heading="Discuss Your Project With TSE Agency"
                subheading="Every solution starts with a structured conversation."
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
