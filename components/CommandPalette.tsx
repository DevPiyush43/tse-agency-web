"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  ArrowRight,
  Compass,
  Layers,
  Calculator,
  Activity,
  MessageSquare,
  Sun,
  Moon,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { solutions } from "@/content/solutions";
import { industries } from "@/content/industries";
import { useEnquiryModal } from "./EnquiryModalContext";
import { useTheme } from "./ThemeProvider";

interface PaletteItem {
  id: string;
  group: "Actions" | "Pages" | "Solutions" | "Industries";
  label: string;
  subtitle?: string;
  keywords?: string;
  onSelect: () => void;
}

export function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (next: boolean) => void;
}) {
  const router = useRouter();
  const { openEnquiryModal } = useEnquiryModal();
  const { resolvedTheme, toggleTheme } = useTheme();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === "Escape" && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const items: PaletteItem[] = useMemo(() => {
    const go = (href: string) => {
      onOpenChange(false);
      router.push(href);
    };

    const base: PaletteItem[] = [
      {
        id: "action-discuss",
        group: "Actions",
        label: "Discuss a Project",
        subtitle: "Open project enquiry modal",
        keywords: "contact enquiry quote talk",
        onSelect: () => {
          onOpenChange(false);
          openEnquiryModal({ source: "Command Palette (Ctrl/Cmd+K)" });
        },
      },
      {
        id: "action-blueprint",
        group: "Actions",
        label: "Build Your Project Blueprint",
        subtitle: "Interactive 5-step scope & INR estimator",
        keywords: "price cost estimate calculator pdf",
        onSelect: () => go("/blueprint"),
      },
      {
        id: "action-diagnostic",
        group: "Actions",
        label: "Run 2-Minute Business Health Diagnostic",
        subtitle: "12-question scorecard & radar chart",
        keywords: "score audit gap assessment",
        onSelect: () => go("/diagnostic"),
      },
      {
        id: "action-theme",
        group: "Actions",
        label: `Switch to ${resolvedTheme === "dark" ? "Light" : "Dark"} Theme`,
        subtitle: "Toggle editorial-tech dark / ivory theme",
        keywords: "theme dark light mode",
        onSelect: () => {
          toggleTheme();
          onOpenChange(false);
        },
      },
      {
        id: "page-home",
        group: "Pages",
        label: "Home",
        subtitle: "Overview, constellation & 6-stage process",
        onSelect: () => go("/"),
      },
      {
        id: "page-about",
        group: "Pages",
        label: "About TSE Agency",
        subtitle: "Practice philosophy, values & leadership",
        onSelect: () => go("/about"),
      },
      {
        id: "page-solutions",
        group: "Pages",
        label: "All Solutions",
        subtitle: "4 integrated business & tech divisions",
        onSelect: () => go("/solutions"),
      },
      {
        id: "page-industries",
        group: "Pages",
        label: "All Industries",
        subtitle: "7 sector practices",
        onSelect: () => go("/industries"),
      },
      {
        id: "page-work",
        group: "Pages",
        label: "Our Work",
        subtitle: "Portfolio & selected engagements",
        onSelect: () => go("/work"),
      },
      {
        id: "page-insights",
        group: "Pages",
        label: "Insights",
        subtitle: "Articles & executive perspectives",
        onSelect: () => go("/insights"),
      },
      {
        id: "page-contact",
        group: "Pages",
        label: "Contact TSE Agency",
        subtitle: "Mumbai, India · piyushpatil8104@gmail.com",
        onSelect: () => go("/contact"),
      },
    ];

    const solItems: PaletteItem[] = solutions.map((s) => ({
      id: `sol-${s.slug}`,
      group: "Solutions",
      label: `${s.number} · ${s.name}`,
      subtitle: s.shortDescription,
      onSelect: () => go(`/solutions/${s.slug}`),
    }));

    const indItems: PaletteItem[] = industries.map((i) => ({
      id: `ind-${i.slug}`,
      group: "Industries",
      label: i.name,
      subtitle: i.shortDescription,
      onSelect: () => go(`/industries/${i.slug}`),
    }));

    return [...base, ...solItems, ...indItems];
  }, [onOpenChange, openEnquiryModal, resolvedTheme, router, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        (item.subtitle && item.subtitle.toLowerCase().includes(q)) ||
        (item.keywords && item.keywords.toLowerCase().includes(q)) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      filtered[activeIndex].onSelect();
    }
  };

  const getIcon = (item: PaletteItem) => {
    if (item.id === "action-discuss") return <MessageSquare className="h-4 w-4" />;
    if (item.id === "action-blueprint") return <Calculator className="h-4 w-4" />;
    if (item.id === "action-diagnostic") return <Activity className="h-4 w-4" />;
    if (item.id === "action-theme") {
      return resolvedTheme === "dark" ? (
        <Sun className="h-4 w-4" />
      ) : (
        <Moon className="h-4 w-4" />
      );
    }
    if (item.group === "Solutions") return <Layers className="h-4 w-4" />;
    return <Compass className="h-4 w-4" />;
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Quick command navigation"
          className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-[12vh]"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => onOpenChange(false)}
            className="fixed inset-0 bg-black/55 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -6 }}
            transition={{ duration: 0.16 }}
            onKeyDown={handleKeyDown}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-[16px] border border-warm-border bg-cream-card shadow-dropdown"
          >
            <div className="flex items-center gap-3 border-b border-warm-divider px-4 py-3.5">
              <Search aria-hidden="true" className="h-4 w-4 text-maroon" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a page, solution, industry, blueprint, or diagnostic..."
                className="w-full bg-transparent text-sm text-ink placeholder:text-ink-soft focus:outline-none"
              />
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                aria-label="Close command palette"
                className="rounded-md p-1 text-ink-soft hover:bg-peach/60 hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[360px] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-4 py-8 text-center text-sm text-ink-muted">
                  No matching destinations for &ldquo;{query}&rdquo;.
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.onSelect}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                        isActive
                          ? "bg-maroon-tint text-ink"
                          : "text-ink-muted hover:bg-cream-subtle"
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-warm-border ${
                            isActive
                              ? "bg-maroon text-white border-maroon"
                              : "bg-cream text-maroon"
                          }`}
                        >
                          {getIcon(item)}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-ink">
                            {item.label}
                          </p>
                          {item.subtitle && (
                            <p className="truncate text-xs text-ink-soft">
                              {item.subtitle}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-soft">
                          {item.group}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5 text-maroon" />
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-warm-divider bg-cream-subtle px-4 py-2 font-mono text-[10px] text-ink-soft">
              <span>↑↓ Navigate · ↵ Open · Esc Close</span>
              <span>TSE Command</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
