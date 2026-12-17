"use client";

import { useState, useRef, type MouseEvent } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { solutions } from "@/content/solutions";

const nodePositions = [
  { x: 24, y: 26, driftX: 4, driftY: -5 }, // 01 Top-left
  { x: 74, y: 22, driftX: -5, driftY: 4 }, // 02 Top-right
  { x: 28, y: 74, driftX: 5, driftY: 5 },  // 03 Bottom-left
  { x: 76, y: 72, driftX: -4, driftY: -4 }, // 04 Bottom-right
];

const edges: Array<[number, number]> = [
  [0, 1],
  [0, 2],
  [1, 3],
  [2, 3],
  [0, 3],
  [1, 2],
];

export function HeroConstellation() {
  const reduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeIdx, setActiveIdx] = useState<number>(1); // Default focus on 02 Technology & Product
  const [mobileIdx, setMobileIdx] = useState<number>(0);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduced || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointer({ x: nx, y: ny });
  };

  const handleMouseLeave = () => {
    setPointer({ x: 0, y: 0 });
  };

  const activeSolution = solutions[activeIdx];
  const mobileSolution = solutions[mobileIdx];

  return (
    <div className="w-full">
      {/* Desktop Interactive Constellation */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative hidden h-[470px] w-full overflow-hidden rounded-[20px] border border-warm-border bg-cream-card shadow-card lg:block"
      >
        {/* Subtle editorial grid backdrop */}
        <div
          aria-hidden="true"
          className="editorial-grid-bg pointer-events-none absolute inset-0 opacity-45"
        />

        {/* Ambient maroon + amber radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(360px circle at ${50 + pointer.x * 16}% ${50 + pointer.y * 16}%, var(--accent-maroon-glow), transparent 68%)`,
          }}
        />

        {/* Top header bar inside constellation */}
        <div className="relative z-10 flex items-center justify-between border-b border-warm-divider/80 bg-cream-card/75 px-5 py-3 backdrop-blur-xs">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-maroon dark:text-amberwarm">
            ● PRACTICE CONSTELLATION
          </span>
          <span className="font-mono text-[10px] text-ink-soft">
            Hover or focus a node
          </span>
        </div>

        {/* SVG Animated Constellation Lines */}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          {edges.map(([a, b], idx) => {
            const pA = nodePositions[a];
            const pB = nodePositions[b];
            const isHighlighted = a === activeIdx || b === activeIdx;
            const pxOffset = reduced ? 0 : pointer.x * 1.4;
            const pyOffset = reduced ? 0 : pointer.y * 1.4;

            return (
              <motion.line
                key={`${a}-${b}-${idx}`}
                x1={pA.x + pxOffset}
                y1={pA.y + pyOffset}
                x2={pB.x + pxOffset}
                y2={pB.y + pyOffset}
                stroke={
                  isHighlighted ? "var(--accent-maroon)" : "var(--border-card)"
                }
                strokeWidth={isHighlighted ? "0.45" : "0.28"}
                strokeDasharray={isHighlighted ? "none" : "1.5 1.5"}
                initial={false}
                animate={{
                  opacity: isHighlighted ? 0.85 : 0.45,
                }}
                transition={{ duration: 0.25 }}
              />
            );
          })}
        </svg>

        {/* 4 Interactive Glowing Nodes */}
        {solutions.map((sol, idx) => {
          const pos = nodePositions[idx];
          const isActive = activeIdx === idx;
          const parallaxX = reduced ? 0 : pointer.x * (idx % 2 === 0 ? 7 : -7);
          const parallaxY = reduced ? 0 : pointer.y * (idx < 2 ? 6 : -6);

          return (
            <motion.div
              key={sol.slug}
              style={{
                left: `${pos.x}%`,
                top: `${pos.y}%`,
              }}
              animate={
                reduced
                  ? { x: "-50%", y: "-50%" }
                  : {
                      x: `calc(-50% + ${parallaxX}px)`,
                      y: [
                        `calc(-50% + ${parallaxY}px)`,
                        `calc(-50% + ${parallaxY + pos.driftY}px)`,
                        `calc(-50% + ${parallaxY}px)`,
                      ],
                    }
              }
              transition={
                reduced
                  ? undefined
                  : {
                      y: {
                        duration: 4.5 + idx * 0.6,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                      x: { duration: 0.18, ease: "easeOut" },
                    }
              }
              className="absolute z-20"
            >
              <button
                type="button"
                onMouseEnter={() => setActiveIdx(idx)}
                onFocus={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                aria-label={`Select Division ${sol.number}: ${sol.name}`}
                aria-pressed={isActive}
                className={`group flex items-center gap-2.5 rounded-full border px-3.5 py-2 text-left transition-all duration-200 ${
                  isActive
                    ? "border-maroon bg-maroon text-white shadow-glow scale-105"
                    : "border-warm-border bg-cream-card/95 text-ink hover:border-maroon/60"
                }`}
              >
                <span
                  className={`inline-flex h-6 w-6 items-center justify-center rounded-full font-mono text-[10px] font-semibold ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-maroon-tint text-maroon dark:text-amberwarm"
                  }`}
                >
                  {sol.number}
                </span>
                <span className="max-w-[140px] truncate text-xs font-semibold">
                  {sol.name.split(" & ")[0]}
                </span>
              </button>
            </motion.div>
          );
        })}

        {/* Expanded Mini-Card Preview for Active Node */}
        <div className="absolute bottom-4 left-4 right-4 z-30">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSolution.slug}
              initial={reduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-between gap-4 rounded-[14px] border border-warm-border bg-cream-card/95 p-4 backdrop-blur-md shadow-card"
            >
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-maroon dark:text-amberwarm">
                  DIVISION {activeSolution.number} · CORE SOLUTION
                </p>
                <h2 className="mt-0.5 font-serif text-[20px] font-semibold leading-snug text-ink">
                  {activeSolution.name}
                </h2>
                <p className="mt-1 truncate text-xs text-ink-muted">
                  {activeSolution.shortDescription}
                </p>
              </div>
              <Link
                href={`/solutions/${activeSolution.slug}`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-btn bg-maroon px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-maroon-dark"
              >
                <span>Explore</span>
                <span aria-hidden="true">→</span>
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile Swipeable / Interactive Card Stack */}
      <div className="lg:hidden">
        <div className="card-surface overflow-hidden">
          <div className="flex items-center justify-between border-b border-warm-divider bg-peach/60 px-5 py-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-maroon dark:text-amberwarm">
              CORE SOLUTIONS ({mobileIdx + 1} / {solutions.length})
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Previous solution"
                onClick={() =>
                  setMobileIdx(
                    (prev) => (prev - 1 + solutions.length) % solutions.length
                  )
                }
                className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-warm-border bg-cream text-ink"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next solution"
                onClick={() =>
                  setMobileIdx((prev) => (prev + 1) % solutions.length)
                }
                className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-warm-border bg-cream text-ink"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <motion.div
            key={mobileSolution.slug}
            drag={reduced ? false : "x"}
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(_, info) => {
              if (info.offset.x < -45) {
                setMobileIdx((prev) => (prev + 1) % solutions.length);
              } else if (info.offset.x > 45) {
                setMobileIdx(
                  (prev) => (prev - 1 + solutions.length) % solutions.length
                );
              }
            }}
            className="p-6"
          >
            <span className="inline-flex rounded-md border border-warm-border bg-maroon-tint px-2.5 py-1 font-mono text-[10.5px] font-semibold text-maroon dark:text-amberwarm">
              DIVISION {mobileSolution.number}
            </span>
            <h2 className="mt-3 font-serif text-[25px] font-semibold leading-snug text-ink">
              {mobileSolution.name}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {mobileSolution.heroIntro}
            </p>
            <div className="mt-5 flex items-center justify-between border-t border-warm-divider pt-4">
              <div className="flex gap-1.5">
                {solutions.map((s, idx) => (
                  <button
                    key={s.slug}
                    type="button"
                    aria-label={`View ${s.name}`}
                    onClick={() => setMobileIdx(idx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === mobileIdx
                        ? "w-6 bg-maroon dark:bg-amberwarm"
                        : "w-2 bg-warm-border"
                    }`}
                  />
                ))}
              </div>
              <Link
                href={`/solutions/${mobileSolution.slug}`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-maroon dark:text-amberwarm"
              >
                <span>Explore</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
