import type { Metadata } from "next";
import {
  Building2,
  Mail,
  Phone,
  MapPin,
  Clock,
  Lock,
  MessageCircle,
  ExternalLink,
} from "lucide-react";
import { siteConfig } from "@/content/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Eyebrow } from "@/components/Eyebrow";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact TSE Agency",
  description:
    "Initiate a commercial or technology discussion with TSE Agency in Mumbai, India. Reach our practice leads by email, phone, or WhatsApp.",
};

export default function ContactPage() {
  return (
    <>
      {/* Top Header */}
      <section className="bg-cream py-12 sm:py-16">
        <div className="container-tse">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
          />

          <Eyebrow>INITIATE ENGAGEMENT</Eyebrow>
          <h1 className="mt-3 font-serif text-[40px] font-semibold leading-[1.1] text-ink sm:text-[50px]">
            Contact TSE Agency
          </h1>
          <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-ink-muted">
            Every solution starts with a conversation. Tell us about your
            business, your challenges or an idea you want to bring to life.
          </p>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="section-divider bg-cream py-14 sm:py-18">
        <div className="container-tse">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Direct Contact Info + Mumbai Location Card */}
            <div className="space-y-6 lg:col-span-5">
              <div>
                <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.15em] text-maroon dark:text-amberwarm">
                  STRATEGIC CONSULTATION
                </p>
                <h2 className="mt-2 font-serif text-[30px] font-semibold leading-tight text-ink sm:text-[34px]">
                  Direct Contact Information
                </h2>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-ink-muted">
                  Reach our practice leads directly for immediate discussions,
                  commercial partnerships, or exploratory technology audits.
                </p>
              </div>

              {/* Peach / Editorial Info Card */}
              <div className="rounded-[16px] border border-warm-border bg-peach p-6 shadow-card sm:p-7">
                <span className="inline-block rounded-md border border-warm-border bg-cream-card px-2.5 py-1 font-mono text-[9.5px] font-medium uppercase tracking-[0.14em] text-maroon dark:text-amberwarm">
                  {siteConfig.contact.department}
                </span>
                <h3 className="mt-3 font-serif text-[24px] font-semibold text-ink">
                  Project &amp; Commercial Inquiries
                </h3>
                <p className="mt-1 text-xs text-ink-muted">
                  Direct access to TSE practice leads and advisory personnel.
                </p>

                <div className="my-5 border-t border-warm-divider" />

                <ul className="space-y-4">
                  <li className="flex items-start gap-3.5">
                    <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-warm-border bg-cream-card text-maroon dark:text-amberwarm">
                      <Building2 aria-hidden="true" className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-ink-soft">
                        DEPARTMENT
                      </p>
                      <p className="text-[13.5px] font-semibold text-ink">
                        {siteConfig.contact.department}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-warm-border bg-cream-card text-maroon dark:text-amberwarm">
                      <Mail aria-hidden="true" className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-ink-soft">
                        EMAIL
                      </p>
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="text-[13.5px] font-semibold text-ink underline-offset-4 hover:text-maroon hover:underline dark:hover:text-amberwarm"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-warm-border bg-cream-card text-maroon dark:text-amberwarm">
                      <Phone aria-hidden="true" className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.14em] text-ink-soft">
                        <span>PHONE</span>
                        <span className="rounded border border-warm-border bg-cream-card px-1.5 py-0.5 font-sans text-[9px] font-medium normal-case tracking-normal text-ink-muted">
                          Tap to Call
                        </span>
                      </p>
                      <a
                        href={siteConfig.contact.phoneHref}
                        className="mt-0.5 inline-block text-[13.5px] font-semibold text-ink underline-offset-4 hover:text-maroon hover:underline dark:hover:text-amberwarm"
                      >
                        {siteConfig.contact.phonePrimary}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-warm-border bg-cream-card text-maroon dark:text-amberwarm">
                      <MessageCircle aria-hidden="true" className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-ink-soft">
                        WHATSAPP DIRECT
                      </p>
                      <a
                        href={siteConfig.contact.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 inline-flex items-center gap-1 text-[13.5px] font-semibold text-maroon underline-offset-4 hover:underline dark:text-amberwarm"
                      >
                        <span>Message on WhatsApp</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-warm-border bg-cream-card text-maroon dark:text-amberwarm">
                      <MapPin aria-hidden="true" className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-ink-soft">
                        LOCATION
                      </p>
                      <p className="text-[13.5px] font-semibold text-ink">
                        {siteConfig.contact.location}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-warm-border bg-cream-card text-maroon dark:text-amberwarm">
                      <Clock aria-hidden="true" className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-ink-soft">
                        OPERATING RHYTHM
                      </p>
                      <p className="text-[13.5px] font-semibold text-ink">
                        {siteConfig.contact.operatingRhythm}
                      </p>
                    </div>
                  </li>
                </ul>

                <div className="mt-6 flex items-start gap-2.5 border-t border-warm-divider pt-4 text-[11.5px] leading-relaxed text-ink-muted">
                  <Lock
                    aria-hidden="true"
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-maroon dark:text-amberwarm"
                  />
                  <p>{siteConfig.contact.confidentialityNote}</p>
                </div>
              </div>

              {/* Mumbai, India Styled Location & Map Card */}
              <div className="card-surface overflow-hidden">
                <div className="flex items-center justify-between border-b border-warm-divider bg-cream-subtle px-5 py-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-maroon dark:text-amberwarm">
                    ● PRACTICE HUB · {siteConfig.contact.location}
                  </span>
                  <span className="font-mono text-[10px] text-ink-soft">
                    {siteConfig.contact.locationCoords}
                  </span>
                </div>
                <div className="h-48 w-full bg-cream-subtle">
                  <iframe
                    title="TSE Agency – Mumbai, India Location Map"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=72.7758%2C18.9220%2C72.9781%2C19.2288&layer=mapnik&marker=19.0760%2C72.8777"
                    className="h-full w-full border-0 grayscale contrast-110"
                    loading="lazy"
                  />
                </div>
                <div className="flex items-center justify-between px-5 py-3 text-xs">
                  <span className="text-ink-muted">
                    Mumbai Metropolitan Region, Maharashtra
                  </span>
                  <a
                    href="https://maps.google.com/?q=Mumbai,India"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-maroon hover:underline dark:text-amberwarm"
                  >
                    <span>Open in Maps</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Project Intake Form */}
            <div className="lg:col-span-7">
              <EnquiryForm source="Contact Page" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
