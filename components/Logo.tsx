import Link from "next/link";

interface LogoProps {
  variant?: "auto" | "light";
  className?: string;
}

export function Logo({ variant = "auto", className = "" }: LogoProps) {
  const isFooterLight = variant === "light";

  return (
    <Link
      href="/"
      aria-label="TSE Agency – Business & Technology Home"
      className={`group inline-flex items-center gap-2.5 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon ${className}`}
    >
      {/* Wordmark: "TSE" in serif with upward-right arrow accent */}
      <span className="relative inline-flex items-center font-serif text-[28px] font-semibold leading-none tracking-[-0.03em]">
        <span
          className={
            isFooterLight
              ? "text-[#FFFAF5]"
              : "text-maroon dark:text-[#E55B60]"
          }
        >
          TSE
        </span>
        <svg
          aria-hidden="true"
          viewBox="0 0 28 24"
          className={`pointer-events-none absolute -right-0.5 -top-0.5 h-6 w-7 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
            isFooterLight
              ? "text-[#F2B35E]"
              : "text-maroon dark:text-amberwarm"
          }`}
          fill="none"
        >
          <path
            d="M4 20L23 3M23 3H15.5M23 3V10.5"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={`font-sans text-[13px] font-semibold tracking-[0.26em] uppercase ${
            isFooterLight ? "text-[#FFFAF5]" : "text-ink"
          }`}
        >
          AGENCY
        </span>
        <span
          className={`mt-1 font-sans text-[8.5px] font-medium tracking-[0.16em] uppercase ${
            isFooterLight ? "text-[#FEEEDC]/80" : "text-ink-muted"
          }`}
        >
          BUSINESS &amp; TECHNOLOGY
        </span>
      </span>
    </Link>
  );
}
