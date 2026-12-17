import Link from "next/link";
import { industries } from "@/content/industries";

export function IndustryMarquee() {
  const repeated = [...industries, ...industries];

  return (
    <div
      aria-label="Industries served"
      className="group relative overflow-hidden border-y border-warm-divider bg-cream-subtle py-4"
    >
      <div className="flex w-max animate-marquee items-center gap-8 group-hover:[animation-play-state:paused]">
        {repeated.map((sector, idx) => (
          <Link
            key={`${sector.slug}-${idx}`}
            href={`/industries/${sector.slug}`}
            className="inline-flex shrink-0 items-center gap-3 font-mono text-[11.5px] uppercase tracking-[0.14em] text-ink-muted transition-colors hover:text-maroon dark:hover:text-amberwarm"
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-maroon dark:bg-amberwarm"
            />
            <span>{sector.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
