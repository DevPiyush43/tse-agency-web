"use client";

import { useEnquiryModal } from "./EnquiryModalContext";

interface DiscussButtonProps {
  label: string;
  source: string;
  preselectedService?: string;
  preselectedIndustry?: string;
  variant?: "primary" | "secondary";
  className?: string;
}

export function DiscussButton({
  label,
  source,
  preselectedService,
  preselectedIndustry,
  variant = "primary",
  className = "",
}: DiscussButtonProps) {
  const { openEnquiryModal } = useEnquiryModal();

  const baseStyles =
    variant === "primary"
      ? "bg-maroon text-white hover:bg-maroon-dark border border-maroon"
      : "bg-cream-card text-ink hover:border-maroon hover:text-maroon border border-warm-border";

  return (
    <button
      type="button"
      onClick={() =>
        openEnquiryModal({
          source,
          preselectedService,
          preselectedIndustry,
        })
      }
      className={`inline-flex items-center justify-center gap-2 rounded-btn px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon focus-visible:ring-offset-2 ${baseStyles} ${className}`}
    >
      {label}
    </button>
  );
}
