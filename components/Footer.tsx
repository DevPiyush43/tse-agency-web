import Link from "next/link";
import { siteConfig } from "@/content/site";
import { solutions } from "@/content/solutions";
import { industries } from "@/content/industries";

export function Footer() {
  return (
    <footer className="border-t border-warm-divider bg-maroon-footer text-[#FFFAF5]">
      <div className="container-tse py-14 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Company Brand & Practice Links */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-block font-serif text-[22px] font-semibold tracking-wide text-[#FFFAF5]"
            >
              TSE AGENCY
            </Link>
            <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#FEEEDC]/80">
              BUSINESS AND TECHNOLOGY CONSULTANCY &amp; SOLUTIONS COMPANY
            </p>
            <p className="mt-4 max-w-sm text-[13px] leading-relaxed text-[#FFFAF5]/80">
              {siteConfig.company.whatWeAre}
            </p>
            <p className="mt-4 font-sans text-[11px] font-semibold tracking-[0.14em] text-[#F2B35E] uppercase">
              {siteConfig.company.tagline}
            </p>

            <div className="mt-6 border-t border-white/15 pt-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#FEEEDC]/75">
                COMPANY &amp; PRACTICE
              </p>
              <ul className="mt-3 space-y-2 text-[12.5px] text-[#FFFAF5]/85">
                {siteConfig.footer.companyLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="transition-colors hover:text-[#F2B35E]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 2 & 3: Explore Solutions & Industries */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#FEEEDC]/75">
              EXPLORE
            </p>
            <div className="mt-4 grid gap-8 sm:grid-cols-2">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#FFFAF5]/65">
                  SOLUTIONS
                </p>
                <ul className="mt-3 space-y-2.5 text-[12.5px] text-[#FFFAF5]/85">
                  {solutions.map((sol) => (
                    <li key={sol.slug}>
                      <Link
                        href={`/solutions/${sol.slug}`}
                        className="transition-colors hover:text-[#F2B35E]"
                      >
                        {sol.name}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      href="/solutions"
                      className="text-[#F2B35E] underline underline-offset-4 transition-colors hover:text-[#FFFAF5]"
                    >
                      All Solutions Overview
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#FFFAF5]/65">
                  INDUSTRIES
                </p>
                <ul className="mt-3 space-y-2.5 text-[12.5px] text-[#FFFAF5]/85">
                  {industries.map((sector) => (
                    <li key={sector.slug}>
                      <Link
                        href={`/industries/${sector.slug}`}
                        className="transition-colors hover:text-[#F2B35E]"
                      >
                        {sector.name}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      href="/industries"
                      className="text-[#F2B35E] underline underline-offset-4 transition-colors hover:text-[#FFFAF5]"
                    >
                      All Industries Overview
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Column 4: Contact */}
          <div className="lg:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#FEEEDC]/75">
              CONTACT
            </p>
            <div className="mt-4 space-y-2.5 text-[12.5px] text-[#FFFAF5]/85">
              <p className="font-medium text-[#FFFAF5]">
                {siteConfig.contact.department}
              </p>
              <p>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="transition-colors hover:text-[#F2B35E]"
                >
                  {siteConfig.contact.email}
                </a>
              </p>
              <p>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="transition-colors hover:text-[#F2B35E]"
                >
                  {siteConfig.contact.phonePrimary}
                </a>
              </p>
              <p>{siteConfig.contact.location}</p>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-md border border-white/20 px-2.5 py-1 text-[11px] font-medium text-[#FFFAF5] transition-colors hover:border-[#F2B35E] hover:text-[#F2B35E]"
                >
                  WhatsApp Direct ↗
                </a>
              </div>

              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-block border-b border-[#F2B35E]/60 pb-0.5 text-[12.5px] font-medium text-[#FFFAF5] transition-colors hover:border-[#FFFAF5] hover:text-[#F2B35E]"
                >
                  Initiate a Project Discussion
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/15 pt-6 text-[11.5px] text-[#FFFAF5]/70 sm:flex-row sm:items-center">
          <p>{siteConfig.company.copyright}</p>
          <div className="flex flex-wrap gap-6">
            <Link href="/blueprint" className="hover:text-[#F2B35E]">
              Blueprint Builder
            </Link>
            <Link href="/diagnostic" className="hover:text-[#F2B35E]">
              Health Diagnostic
            </Link>
            <Link href="/work" className="hover:text-[#FFFAF5]">
              Work
            </Link>
            <Link href="/insights" className="hover:text-[#FFFAF5]">
              Insights
            </Link>
            <Link href="/contact" className="hover:text-[#FFFAF5]">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
