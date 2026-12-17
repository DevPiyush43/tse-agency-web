"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ArrowUpRight,
  ChevronDown,
  Sun,
  Moon,
  Command,
  Calculator,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "./Logo";
import { DiscussButton } from "./DiscussButton";
import { CommandPalette } from "./CommandPalette";
import { useTheme } from "./ThemeProvider";
import { siteConfig } from "@/content/site";
import { solutions } from "@/content/solutions";
import { industries } from "@/content/industries";

type DropdownType = "solutions" | "industries" | null;

export function Navbar() {
  const pathname = usePathname();
  const { resolvedTheme, toggleTheme } = useTheme();
  const [activeDropdown, setActiveDropdown] = useState<DropdownType>(null);
  const [previewSolutionSlug, setPreviewSolutionSlug] = useState(
    solutions[0].slug
  );
  const [previewIndustrySlug, setPreviewIndustrySlug] = useState(
    industries[0].slug
  );
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<DropdownType>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setActiveDropdown(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveDropdown(null);
        setMobileOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const isActiveLink = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const openDropdown = (type: DropdownType) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setActiveDropdown(type);
  };

  const scheduleClose = () => {
    closeTimerRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 160);
  };

  const col1Industries = industries.filter((i) => i.column === 1);
  const col2Industries = industries.filter((i) => i.column === 2);

  const previewSolution =
    solutions.find((s) => s.slug === previewSolutionSlug) ?? solutions[0];
  const previewIndustry =
    industries.find((i) => i.slug === previewIndustrySlug) ?? industries[0];

  return (
    <>
      <header
        ref={navRef}
        className="sticky top-0 z-40 border-b border-warm-divider/85 bg-cream/90 backdrop-blur-md"
      >
        <div className="container-tse relative flex h-[76px] items-center justify-between gap-3">
          {/* Left: Logo */}
          <Logo />

          {/* Center: Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-5 xl:gap-6 lg:flex"
          >
            {siteConfig.navLinks.map((item) => {
              const active = isActiveLink(item.href);
              const hasDropdown = item.hasDropdown;

              if (!hasDropdown) {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`text-[13.5px] transition-colors ${
                      active
                        ? "font-semibold text-maroon dark:text-amberwarm"
                        : "font-normal text-ink-muted hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              }

              const isDropdownOpen = activeDropdown === hasDropdown;

              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => openDropdown(hasDropdown)}
                  onMouseLeave={scheduleClose}
                >
                  <button
                    type="button"
                    aria-expanded={isDropdownOpen}
                    aria-haspopup="true"
                    onClick={() =>
                      setActiveDropdown(isDropdownOpen ? null : hasDropdown)
                    }
                    className={`inline-flex items-center gap-1 py-2 text-[13.5px] transition-colors ${
                      active || isDropdownOpen
                        ? "font-semibold text-maroon dark:text-amberwarm"
                        : "font-normal text-ink-muted hover:text-ink"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isDropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Animated Mega-Dropdown with Preview Side Panel */}
                  <AnimatePresence>
                    {isDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.99 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.99 }}
                        transition={{ duration: 0.18, ease: "easeOut" }}
                        onMouseEnter={() => openDropdown(hasDropdown)}
                        onMouseLeave={scheduleClose}
                        className="absolute left-1/2 top-full z-50 mt-2 w-[740px] -translate-x-1/2 overflow-hidden rounded-[16px] border border-warm-border bg-cream-card shadow-dropdown"
                      >
                        {hasDropdown === "industries" ? (
                          <div className="grid grid-cols-12">
                            <div className="col-span-8 p-6">
                              <div className="mb-4 flex items-center justify-between border-b border-warm-divider pb-3">
                                <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.15em] text-maroon dark:text-amberwarm">
                                  SECTOR PRACTICES
                                </span>
                                <Link
                                  href="/industries"
                                  className="inline-flex items-center gap-1 text-xs font-semibold text-maroon hover:text-maroon-dark dark:text-amberwarm"
                                >
                                  <span>Overview</span>
                                  <span aria-hidden="true">→</span>
                                </Link>
                              </div>

                              <div className="grid grid-cols-2 gap-x-6">
                                <div>
                                  {col1Industries.map((sector) => (
                                    <Link
                                      key={sector.slug}
                                      href={`/industries/${sector.slug}`}
                                      onMouseEnter={() =>
                                        setPreviewIndustrySlug(sector.slug)
                                      }
                                      onFocus={() =>
                                        setPreviewIndustrySlug(sector.slug)
                                      }
                                      className="group flex items-center justify-between border-b border-warm-divider py-2.5 text-[13px] text-ink transition-colors hover:text-maroon dark:hover:text-amberwarm"
                                    >
                                      <span>{sector.name}</span>
                                      <ArrowUpRight
                                        aria-hidden="true"
                                        className="h-3.5 w-3.5 text-ink-soft transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-maroon dark:group-hover:text-amberwarm"
                                      />
                                    </Link>
                                  ))}
                                </div>
                                <div>
                                  {col2Industries.map((sector) => (
                                    <Link
                                      key={sector.slug}
                                      href={`/industries/${sector.slug}`}
                                      onMouseEnter={() =>
                                        setPreviewIndustrySlug(sector.slug)
                                      }
                                      onFocus={() =>
                                        setPreviewIndustrySlug(sector.slug)
                                      }
                                      className="group flex items-center justify-between border-b border-warm-divider py-2.5 text-[13px] text-ink transition-colors hover:text-maroon dark:hover:text-amberwarm"
                                    >
                                      <span>{sector.name}</span>
                                      <ArrowUpRight
                                        aria-hidden="true"
                                        className="h-3.5 w-3.5 text-ink-soft transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-maroon dark:group-hover:text-amberwarm"
                                      />
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            </div>

                            {/* Preview Side Panel */}
                            <div className="col-span-4 flex flex-col justify-between border-l border-warm-divider bg-peach/70 p-5">
                              <div>
                                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-maroon dark:text-amberwarm">
                                  SECTOR PREVIEW
                                </p>
                                <h3 className="mt-2 font-serif text-[20px] font-semibold leading-snug text-ink">
                                  {previewIndustry.name}
                                </h3>
                                <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                                  {previewIndustry.shortDescription}
                                </p>
                              </div>
                              <Link
                                href={`/industries/${previewIndustry.slug}`}
                                className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-maroon dark:text-amberwarm"
                              >
                                Open Sector Practice →
                              </Link>
                            </div>
                          </div>
                        ) : (
                          <div className="grid grid-cols-12">
                            <div className="col-span-7 p-6">
                              <div className="mb-4 flex items-center justify-between border-b border-warm-divider pb-3">
                                <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.15em] text-maroon dark:text-amberwarm">
                                  CORE SOLUTIONS
                                </span>
                                <Link
                                  href="/solutions"
                                  className="inline-flex items-center gap-1 text-xs font-semibold text-maroon hover:text-maroon-dark dark:text-amberwarm"
                                >
                                  <span>Overview</span>
                                  <span aria-hidden="true">→</span>
                                </Link>
                              </div>

                              <div>
                                {solutions.map((sol) => (
                                  <Link
                                    key={sol.slug}
                                    href={`/solutions/${sol.slug}`}
                                    onMouseEnter={() =>
                                      setPreviewSolutionSlug(sol.slug)
                                    }
                                    onFocus={() =>
                                      setPreviewSolutionSlug(sol.slug)
                                    }
                                    className="group flex items-center justify-between gap-2 border-b border-warm-divider py-3 text-[13.5px] text-ink transition-colors hover:text-maroon dark:hover:text-amberwarm"
                                  >
                                    <span className="flex items-center gap-2.5">
                                      <span className="font-mono text-[11px] font-semibold text-maroon dark:text-amberwarm">
                                        {sol.number}
                                      </span>
                                      <span className="font-medium">
                                        {sol.name}
                                      </span>
                                    </span>
                                    <ArrowUpRight
                                      aria-hidden="true"
                                      className="h-3.5 w-3.5 shrink-0 text-ink-soft transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-maroon dark:group-hover:text-amberwarm"
                                    />
                                  </Link>
                                ))}
                              </div>
                            </div>

                            {/* Preview Side Panel */}
                            <div className="col-span-5 flex flex-col justify-between border-l border-warm-divider bg-peach/70 p-5">
                              <div>
                                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-maroon dark:text-amberwarm">
                                  DIVISION {previewSolution.number}
                                </p>
                                <h3 className="mt-2 font-serif text-[21px] font-semibold leading-snug text-ink">
                                  {previewSolution.name}
                                </h3>
                                <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                                  {previewSolution.heroIntro}
                                </p>
                              </div>
                              <div className="mt-4 flex flex-col gap-2 border-t border-warm-divider pt-3">
                                <Link
                                  href={`/solutions/${previewSolution.slug}`}
                                  className="text-xs font-semibold text-maroon dark:text-amberwarm"
                                >
                                  Explore Division →
                                </Link>
                                <Link
                                  href="/blueprint"
                                  className="text-[11px] font-mono text-ink-muted hover:text-ink"
                                >
                                  Estimate INR Scope in Blueprint ↗
                                </Link>
                              </div>
                            </div>
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          {/* Right: Utilities + Blueprint + Discuss CTA */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open quick command palette (Ctrl+K)"
              title="Quick Navigation (Ctrl+K)"
              className="hidden h-9 items-center gap-1.5 rounded-btn border border-warm-border bg-cream-card px-2.5 font-mono text-[11px] text-ink-muted transition-colors hover:border-maroon hover:text-ink sm:inline-flex"
            >
              <Command aria-hidden="true" className="h-3.5 w-3.5" />
              <span className="hidden xl:inline">K</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${resolvedTheme === "dark" ? "light" : "dark"} theme`}
              title="Toggle theme"
              className="inline-flex h-9 w-9 items-center justify-center rounded-btn border border-warm-border bg-cream-card text-ink-muted transition-colors hover:border-maroon hover:text-ink"
            >
              {resolvedTheme === "dark" ? (
                <Sun aria-hidden="true" className="h-4 w-4 text-amberwarm" />
              ) : (
                <Moon aria-hidden="true" className="h-4 w-4" />
              )}
            </button>

            <Link
              href="/blueprint"
              className="hidden items-center gap-1.5 rounded-btn border border-warm-border bg-cream-card px-3 py-2 text-[12.5px] font-semibold text-ink transition-colors hover:border-maroon hover:text-maroon dark:hover:text-amberwarm xl:inline-flex"
            >
              <Calculator aria-hidden="true" className="h-3.5 w-3.5 text-maroon dark:text-amberwarm" />
              <span>Blueprint</span>
            </Link>

            <div className="hidden lg:block">
              <DiscussButton
                label="Discuss a Project"
                source={`Navbar (${pathname})`}
                className="px-4 py-2 text-[13px]"
              />
            </div>

            <button
              type="button"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-btn border border-warm-border bg-cream-card text-ink transition-colors hover:border-maroon hover:text-maroon lg:hidden"
            >
              {mobileOpen ? (
                <X aria-hidden="true" className="h-5 w-5" />
              ) : (
                <Menu aria-hidden="true" className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden border-t border-warm-divider bg-cream lg:hidden"
            >
              <nav
                aria-label="Mobile navigation"
                className="container-tse flex flex-col py-5"
              >
                {siteConfig.navLinks.map((item) => {
                  const active = isActiveLink(item.href);

                  if (!item.hasDropdown) {
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`border-b border-warm-divider py-3.5 text-sm ${
                          active
                            ? "font-semibold text-maroon dark:text-amberwarm"
                            : "font-medium text-ink"
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  }

                  const isSubOpen = mobileAccordion === item.hasDropdown;

                  return (
                    <div
                      key={item.href}
                      className="border-b border-warm-divider py-1"
                    >
                      <button
                        type="button"
                        aria-expanded={isSubOpen}
                        onClick={() =>
                          setMobileAccordion(
                            isSubOpen ? null : item.hasDropdown!
                          )
                        }
                        className={`flex w-full items-center justify-between py-3 text-sm ${
                          active
                            ? "font-semibold text-maroon dark:text-amberwarm"
                            : "font-medium text-ink"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          aria-hidden="true"
                          className={`h-4 w-4 transition-transform ${
                            isSubOpen ? "rotate-180" : "text-ink-muted"
                          }`}
                        />
                      </button>

                      {isSubOpen && (
                        <div className="mb-3 space-y-1 pl-3">
                          <Link
                            href={item.href}
                            className="block py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-maroon dark:text-amberwarm"
                          >
                            Overview →
                          </Link>
                          {item.hasDropdown === "solutions"
                            ? solutions.map((sol) => (
                                <Link
                                  key={sol.slug}
                                  href={`/solutions/${sol.slug}`}
                                  className="flex items-center justify-between py-2 text-sm text-ink-muted hover:text-maroon"
                                >
                                  <span>
                                    <span className="mr-2 font-mono text-xs text-maroon dark:text-amberwarm">
                                      {sol.number}
                                    </span>
                                    {sol.name}
                                  </span>
                                  <ArrowUpRight
                                    aria-hidden="true"
                                    className="h-3.5 w-3.5"
                                  />
                                </Link>
                              ))
                            : industries.map((sector) => (
                                <Link
                                  key={sector.slug}
                                  href={`/industries/${sector.slug}`}
                                  className="flex items-center justify-between py-2 text-sm text-ink-muted hover:text-maroon"
                                >
                                  <span>{sector.name}</span>
                                  <ArrowUpRight
                                    aria-hidden="true"
                                    className="h-3.5 w-3.5"
                                  />
                                </Link>
                              ))}
                        </div>
                      )}
                    </div>
                  );
                })}

                <div className="grid grid-cols-2 gap-3 pt-5">
                  <Link
                    href="/blueprint"
                    className="inline-flex items-center justify-center rounded-btn border border-warm-border bg-cream-card px-4 py-2.5 text-sm font-semibold text-ink"
                  >
                    Build Blueprint
                  </Link>
                  <Link
                    href="/diagnostic"
                    className="inline-flex items-center justify-center rounded-btn border border-warm-border bg-cream-card px-4 py-2.5 text-sm font-semibold text-ink"
                  >
                    Health Check
                  </Link>
                </div>

                <div className="pt-3">
                  <DiscussButton
                    label="Discuss a Project"
                    source={`Mobile Navbar (${pathname})`}
                    className="w-full py-3"
                  />
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
    </>
  );
}
