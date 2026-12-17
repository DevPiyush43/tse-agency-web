import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle } from "lucide-react";
import { industries, getIndustryBySlug } from "@/content/industries";
import { getSolutionBySlug } from "@/content/solutions";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Eyebrow } from "@/components/Eyebrow";
import { DiscussButton } from "@/components/DiscussButton";
import { Accordion } from "@/components/Accordion";
import { EnquiryForm } from "@/components/EnquiryForm";

interface IndustryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return industries.map((sector) => ({ slug: sector.slug }));
}

export async function generateMetadata({
  params,
}: IndustryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const sector = getIndustryBySlug(slug);
  if (!sector) {
    return { title: "Industry Not Found" };
  }
  return {
    title: sector.name,
    description: sector.heroIntro,
    openGraph: {
      title: `${sector.name} | TSE Agency`,
      description: sector.heroIntro,
    },
  };
}

export default async function IndustryDetailPage({ params }: IndustryPageProps) {
  const { slug } = await params;
  const sector = getIndustryBySlug(slug);

  if (!sector) {
    notFound();
  }

  const relevantSolutions = sector.relevantSolutions
    .map((sSlug) => getSolutionBySlug(sSlug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <>
      {/* 1. Breadcrumb & Header */}
      <section className="bg-cream py-12 sm:py-16">
        <div className="container-tse">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Industries", href: "/industries" },
              { label: sector.name },
            ]}
          />

          <Eyebrow>SECTOR PRACTICE</Eyebrow>
          <h1 className="mt-3 font-serif text-[38px] font-semibold leading-[1.1] text-ink sm:text-[48px] lg:text-[52px]">
            {sector.name}
          </h1>

          <div className="mt-5 flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <p className="max-w-2xl text-[16px] leading-relaxed text-ink-muted">
              {sector.heroIntro}
            </p>
            <div className="shrink-0">
              <DiscussButton
                label="Discuss Sector Project"
                source={`${sector.name} Industry page – Hero`}
                preselectedIndustry={sector.name}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Sector Overview */}
      <section className="section-divider bg-cream py-12 sm:py-16">
        <div className="container-tse">
          <div className="max-w-3xl rounded-[16px] border border-warm-border bg-peach p-7 shadow-card sm:p-9">
            <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.15em] text-maroon">
              SECTOR CONTEXT
            </p>
            <h2 className="mt-2 font-serif text-[26px] font-semibold text-ink sm:text-[30px]">
              Operational Reality &amp; Digital Leverage
            </h2>
            <p className="mt-3.5 text-[15px] leading-relaxed text-ink-muted">
              {sector.overview}
            </p>
          </div>
        </div>
      </section>

      {/* 3. Sector Challenges */}
      <section className="section-divider bg-cream py-14 sm:py-18">
        <div className="container-tse">
          <Eyebrow>DIAGNOSIS</Eyebrow>
          <h2 className="mt-3 font-serif text-[32px] font-semibold text-ink sm:text-[38px]">
            Common Challenges in {sector.name}
          </h2>
          <p className="mt-2.5 text-[15px] text-ink-muted">
            Key commercial and operational bottlenecks our practice addresses in
            this sector:
          </p>

          <div className="mt-9 grid gap-5 md:grid-cols-2">
            {sector.challenges.map((challenge) => (
              <div key={challenge.title} className="card-surface p-7">
                <div className="flex items-start gap-3">
                  <AlertTriangle
                    aria-hidden="true"
                    className="mt-1 h-4 w-4 shrink-0 text-maroon"
                  />
                  <div>
                    <h3 className="font-serif text-[21px] font-semibold text-ink">
                      {challenge.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-ink-muted">
                      {challenge.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Relevant Solutions */}
      <section className="section-divider bg-peach py-16 sm:py-20">
        <div className="container-tse">
          <Eyebrow>APPLIED CAPABILITIES</Eyebrow>
          <h2 className="mt-3 font-serif text-[32px] font-semibold text-ink sm:text-[38px]">
            Relevant TSE Solutions
          </h2>

          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {relevantSolutions.map((sol) => (
              <div
                key={sol.slug}
                className="card-surface flex flex-col justify-between p-6"
              >
                <div>
                  <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-maroon">
                    DIVISION {sol.number}
                  </span>
                  <h3 className="mt-2 font-serif text-[23px] font-semibold leading-snug text-ink">
                    {sol.name}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-ink-muted">
                    {sol.shortDescription}
                  </p>
                </div>
                <Link
                  href={`/solutions/${sol.slug}`}
                  className="mt-5 inline-flex items-center gap-1 text-[13px] font-semibold text-maroon hover:text-maroon-dark"
                >
                  <span>Explore Solution</span>
                  <span aria-hidden="true">&gt;</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Sector FAQ */}
      <section className="section-divider bg-cream py-16 sm:py-20">
        <div className="container-tse">
          <div className="text-center">
            <Eyebrow>SECTOR INQUIRIES</Eyebrow>
            <h2 className="mt-3 font-serif text-[32px] font-semibold text-ink sm:text-[38px]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mx-auto mt-10 max-w-3xl">
            <Accordion items={sector.faqs} defaultOpenIndex={0} />
          </div>
        </div>
      </section>

      {/* 6. CTA & Enquiry Form */}
      <section className="section-divider bg-peach py-16 sm:py-20">
        <div className="container-tse">
          <div className="mx-auto max-w-3xl card-surface p-7 sm:p-10 lg:p-12">
            <EnquiryForm
              embedded
              source={`${sector.name} Industry page`}
              defaultIndustry={sector.name}
              eyebrow="ENGAGEMENT INITIATION"
              heading={`Discuss Your ${sector.name} Initiative`}
              subheading="Share your operational priorities and our practice leads will respond promptly."
            />
          </div>
        </div>
      </section>
    </>
  );
}
