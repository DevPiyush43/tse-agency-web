import Link from "next/link";
import { Eyebrow } from "@/components/Eyebrow";

export default function NotFound() {
  return (
    <section className="bg-cream py-24 sm:py-32">
      <div className="container-tse">
        <div className="mx-auto max-w-xl card-surface p-8 text-center sm:p-12">
          <Eyebrow>ERROR 404</Eyebrow>
          <h1 className="mt-3 font-serif text-[40px] font-semibold leading-tight text-ink sm:text-[48px]">
            Page Not Found
          </h1>
          <p className="mt-3 text-[15.5px] leading-relaxed text-ink-muted">
            The requested page could not be located. It may have moved or the
            address may contain a typo.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-btn bg-maroon px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-maroon-dark"
            >
              Return Home →
            </Link>
            <Link
              href="/solutions"
              className="inline-flex items-center justify-center rounded-btn border border-warm-border bg-cream-card px-6 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-maroon hover:text-maroon"
            >
              Explore Solutions
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
