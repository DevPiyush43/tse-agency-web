"use client";

import { useState } from "react";
import Link from "next/link";
import { FolderOpen, ArrowRight } from "lucide-react";
import {
  workCategories,
  workItems,
  type WorkCategory,
} from "@/content/work";
import { DiscussButton } from "./DiscussButton";

export function WorkRepository() {
  const [selectedCategory, setSelectedCategory] =
    useState<WorkCategory>("All Categories");

  const filteredItems =
    selectedCategory === "All Categories"
      ? workItems
      : workItems.filter((item) => item.category === selectedCategory);

  return (
    <>
      {/* Category Filter Bar */}
      <section className="section-divider bg-cream py-4">
        <div className="container-tse flex flex-wrap items-center gap-2.5">
          <span className="mr-2 font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-ink-soft">
            CATEGORIES:
          </span>
          {workCategories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={isActive}
                className={`rounded-md border px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon ${
                  isActive
                    ? "border-maroon bg-maroon text-white"
                    : "border-warm-border bg-peach/55 text-ink-muted hover:border-maroon/40 hover:text-ink"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      {/* Grid or Empty State */}
      <section className="section-divider bg-cream py-16 sm:py-20">
        <div className="container-tse">
          {filteredItems.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="card-surface flex flex-col justify-between p-7 transition-shadow hover:shadow-card-hover"
                >
                  <div>
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-maroon">
                      {item.category}
                    </span>
                    <h2 className="mt-2 font-serif text-[24px] font-semibold leading-snug text-ink">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-xs font-medium text-ink-soft">
                      {item.client}
                    </p>
                    <p className="mt-3 text-[14.5px] leading-relaxed text-ink-muted">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-warm-divider pt-4">
                    {item.outcome ? (
                      <span className="font-mono text-xs font-medium text-maroon">
                        {item.outcome}
                      </span>
                    ) : (
                      <span className="font-mono text-xs text-ink-soft">
                        TSE Engagement
                      </span>
                    )}
                    {item.link && (
                      <Link
                        href={item.link}
                        className="text-xs font-semibold text-maroon hover:text-maroon-dark"
                      >
                        View →
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mx-auto max-w-xl">
              <div className="card-surface p-8 text-center sm:p-12">
                <div className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-xl border border-warm-border bg-maroon-tint text-maroon">
                  <FolderOpen aria-hidden="true" className="h-5 w-5" />
                </div>
                <h2 className="mt-4 font-serif text-[26px] font-semibold text-ink">
                  Our Work
                </h2>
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
                    source="Work Page – Empty State"
                    variant="secondary"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
