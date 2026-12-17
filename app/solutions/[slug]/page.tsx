import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, Check, Activity } from "lucide-react";
import { solutions, getSolutionBySlug } from "@/content/solutions";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Eyebrow } from "@/components/Eyebrow";
import { DiscussButton } from "@/components/DiscussButton";
import { ServiceIcon } from "@/components/ServiceIcon";
import { Accordion } from "@/components/Accordion";
import { EnquiryForm } from "@/components/EnquiryForm";
import { CompactBlueprintWidget } from "@/components/CompactBlueprintWidget";
import { SpotlightCard } from "@/components/EditorialPrimitives";

interface SolutionPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return solutions.map((sol) => ({ slug: sol.slug }));
}

export async function generateMetadata({
  params,
}: SolutionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);
  if (!solution) {
    return { title: "Solution Not Found" };
  }
  return {
    title: solution.name,
    description: solution.heroIntro,
    openGraph: {
      title: `${solution.name} | TSE Agency`,
      description: solution.heroIntro,
    },
  };
}

export default async function SolutionDetailPage({ params }: SolutionPageProps) {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);

  if (!solution) {
    notFound();
  }

  const partnerDivisions = solutions.filter((s) => s.slug !== solution.slug);

  return (
    <>
      {/* 1. Breadcrumb & 2. Hero Header */}
      <section className="bg-cream py-12 sm:py-16">
        <div className="container-tse">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Solutions", href: "/solutions" },
              { label: solution.name },
            ]}
          />

          <Eyebrow>DIVISION {solution.number} – CORE SOLUTION</Eyebrow>
          <h1 className="mt-3 font-serif text-[38px] font-semibold leading-[1.1] text-ink sm:text-[48px] lg:text-[52px]">
            {solution.name}
          </h1>

          <div className="mt-5 flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <p className="max-w-2xl text-[16px] leading-relaxed text-ink-muted">
              {solution.heroIntro}
            </p>
            <div className="shrink-0">
              <DiscussButton
                label="Discuss This Solution"
                source={`${solution.name} page – Hero`}
                preselectedService={solution.name}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Practice Overview Card */}
      <section className="section-divider bg-cream py-12 sm:py-16">
        <div className="container-tse space-y-10">
          <div className="max-w-3xl rounded-[16px] border border-warm-border bg-peach p-7 shadow-card sm:p-9">
            <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.15em] text-maroon dark:text-amberwarm">
              PRACTICE OVERVIEW
            </p>
            <h2 className="mt-2 font-serif text-[26px] font-semibold leading-snug text-ink sm:text-[30px]">
              {solution.overview.title}
            </h2>
            <p className="mt-3.5 text-[15px] leading-relaxed text-ink-muted">
              {solution.overview.body}
            </p>
          </div>

          {/* Embedded Compact Blueprint Builder */}
          <CompactBlueprintWidget
            solutionSlug={solution.slug}
            solutionName={solution.name}
          />
        </div>
      </section>

      {/* 4. [CARD AREA A] What We Deliver */}
      <section className="section-divider bg-cream py-14 sm:py-18">
        <div className="container-tse">
          <Eyebrow>CAPABILITIES</Eyebrow>
          <h2 className="mt-3 font-serif text-[32px] font-semibold text-ink sm:text-[38px]">
            What We Deliver
          </h2>

          <div className="mt-9 grid gap-6 md:grid-cols-2">
            {solution.services.map((service) => (
              <SpotlightCard key={service.title} className="p-7">
                <div className="flex h-full flex-col">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-warm-border bg-maroon-tint text-maroon dark:text-amberwarm">
                    <ServiceIcon name={service.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-serif text-[24px] font-semibold leading-snug text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-ink-muted">
                    {service.description}
                  </p>

                  {service.bullets && service.bullets.length > 0 && (
                    <ul className="mt-5 space-y-2 border-t border-warm-divider pt-4">
                      {service.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-[13.5px] text-ink"
                        >
                          <Check
                            aria-hidden="true"
                            className="mt-0.5 h-4 w-4 shrink-0 text-maroon dark:text-amberwarm"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Diagnosis (2x2 Grid + 2-Minute Diagnostic CTA) */}
      <section className="section-divider bg-cream py-14 sm:py-18">
        <div className="container-tse">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <Eyebrow>DIAGNOSIS</Eyebrow>
              <h2 className="mt-3 font-serif text-[32px] font-semibold text-ink sm:text-[38px]">
                Business Challenges We Address in This Practice
              </h2>
              <p className="mt-2.5 text-[15px] text-ink-muted">
                When these constraints appear, standard commercial and
                operational performance declines:
              </p>
            </div>
            <Link
              href="/diagnostic"
              className="inline-flex shrink-0 items-center gap-2 rounded-btn border border-maroon/35 bg-maroon-tint px-4 py-2.5 text-xs font-semibold text-maroon transition-colors hover:bg-maroon hover:text-white dark:text-amberwarm dark:hover:text-white"
            >
              <Activity aria-hidden="true" className="h-4 w-4" />
              <span>Run a 2-minute diagnostic</span>
            </Link>
          </div>

          <div className="mt-9 grid gap-5 md:grid-cols-2">
            {solution.challenges.map((challenge) => (
              <SpotlightCard key={challenge.title} enableTilt={false} className="p-7">
                <div className="flex items-start gap-3">
                  <AlertTriangle
                    aria-hidden="true"
                    className="mt-1 h-4 w-4 shrink-0 text-maroon dark:text-amberwarm"
                  />
                  <div>
                    <h3 className="font-serif text-[21px] font-semibold leading-snug text-ink">
                      {challenge.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-ink-muted">
                      {challenge.description}
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Partner Divisions */}
      <section className="section-divider bg-cream py-14 sm:py-18">
        <div className="container-tse">
          <Eyebrow>CROSS-PRACTICE SYNERGY</Eyebrow>
          <h2 className="mt-3 font-serif text-[30px] font-semibold text-ink sm:text-[34px]">
            Partner Divisions
          </h2>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {partnerDivisions.map((partner) => (
              <SpotlightCard key={partner.slug} className="p-6">
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-maroon dark:text-amberwarm">
                      DIVISION {partner.number}
                    </span>
                    <h3 className="mt-2 font-serif text-[22px] font-semibold leading-snug text-ink">
                      {partner.name}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-ink-muted">
                      {partner.shortDescription}
                    </p>
                  </div>
                  <Link
                    href={`/solutions/${partner.slug}`}
                    className="mt-5 inline-flex items-center gap-1 text-[13px] font-semibold text-maroon transition-colors hover:text-maroon-dark dark:text-amberwarm"
                  >
                    <span>Explore Partner Division</span>
                    <span aria-hidden="true">&gt;</span>
                  </Link>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Engagements */}
      <section className="section-divider bg-peach py-16 sm:py-20">
        <div className="container-tse">
          <Eyebrow>ENGAGEMENTS</Eyebrow>
          <h2 className="mt-3 font-serif text-[32px] font-semibold text-ink sm:text-[38px]">
            Relevant Work &amp; Engagements
          </h2>

          {solution.work.length > 0 ? (
            <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {solution.work.map((item) => (
                <div key={item.title} className="card-surface flex flex-col p-6">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-maroon dark:text-amberwarm">
                    {item.client}
                  </p>
                  <h3 className="mt-2 font-serif text-[23px] font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[14.5px] leading-relaxed text-ink-muted">
                    {item.summary}
                  </p>
                  {item.link && (
                    <Link
                      href={item.link}
                      className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-maroon dark:text-amberwarm"
                    >
                      View Case Study →
                    </Link>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="mx-auto mt-10 max-w-xl">
              <div className="card-surface p-8 text-center sm:p-10">
                <h3 className="font-serif text-[24px] font-semibold text-ink">
                  Our Work in {solution.name}
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-ink-muted">
                  Selected solutions, implementations, and projects delivered by
                  TSE Agency in this practice will be featured as deliverables
                  are published.
                </p>
                <div className="mt-6">
                  <DiscussButton
                    label={`Discuss ${solution.name} →`}
                    source={`${solution.name} page – Engagements`}
                    preselectedService={solution.name}
                    variant="secondary"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 8. FAQ */}
      <section className="section-divider bg-cream py-16 sm:py-20">
        <div className="container-tse">
          <div className="text-center">
            <Eyebrow>PRACTICE INQUIRIES</Eyebrow>
            <h2 className="mt-3 font-serif text-[32px] font-semibold text-ink sm:text-[38px]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mx-auto mt-10 max-w-3xl">
            <Accordion items={solution.faqs} defaultOpenIndex={0} />
          </div>
        </div>
      </section>

      {/* 9. Engagement Initiation Card */}
      <section className="section-divider bg-peach py-16 sm:py-20">
        <div className="container-tse">
          <div className="mx-auto max-w-3xl card-surface p-7 sm:p-10 lg:p-12">
            <div className="mb-8 text-center">
              <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.16em] text-maroon dark:text-amberwarm">
                ENGAGEMENT INITIATION
              </p>
              <h2 className="mt-2 font-serif text-[32px] font-semibold leading-tight text-ink sm:text-[36px]">
                Ready to explore {solution.name}?
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-ink-muted">
                Connect with our practice leads to review your business context,
                operational challenges, and expected outcomes.
              </p>
            </div>

            <EnquiryForm
              embedded
              source={`${solution.name} page`}
              defaultService={solution.name}
              eyebrow="DIRECT PRACTICE INTAKE"
              heading={`Discuss ${solution.name}`}
              subheading="Your enquiry is routed directly to our practice leads."
            />
          </div>
        </div>
      </section>
    </>
  );
}
