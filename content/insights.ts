export interface InsightArticle {
  slug: string;
  title: string;
  date: string;
  category: string;
  readTime: string;
  excerpt: string;
  body: string; // MDX content
}

export const insights: InsightArticle[] = [
  {
    slug: "bridging-commercial-strategy-and-software-architecture",
    title: "Why Commercial Strategy and Software Architecture Belong in One Room", // EDIT:
    date: "2026-10-14", // EDIT:
    category: "Business Strategy", // EDIT:
    readTime: "5 min read", // EDIT:
    excerpt:
      "When commercial diagnostics and technical architecture are separated across vendors, organizations ship software that works technically but misses unit-economic reality.", // EDIT:
    body: `
## The Cost of Disconnected Advisory

Most mid-market organizations encounter a familiar pattern: a management consultancy delivers a strategic roadmap in slides, and months later an external software vendor interprets those slides into technical tickets. By the time the platform launches, operational constraints and unit economics have drifted.

### Three Principles for Accountable Delivery

1. **Diagnose Before Specifying Code** — Every software initiative should begin with an explicit commercial hypothesis: which bottleneck is being removed, and how will margin or throughput improve?
2. **Design Data Models Around Business Reality** — Fragile reporting almost always traces back to rushed entity modeling during early product builds.
3. **Establish Single-Point Ownership** — When strategy, UX, engineering, and workflow automation share one delivery cadence, handoff friction disappears.

> [EDIT: Replace or expand this article with TSE Agency's proprietary case perspectives and executive essays.]
`,
  },
  {
    slug: "replacing-spreadsheet-operations-with-resilient-automation",
    title: "Moving Beyond Fragile Spreadsheets: Designing Resilient Operational Automation", // EDIT:
    date: "2026-09-22", // EDIT:
    category: "AI & Operations", // EDIT:
    readTime: "6 min read", // EDIT:
    excerpt:
      "How disciplined workflow orchestration, explicit error queues, and human-in-the-loop checkpoints turn ad-hoc automations into dependable infrastructure.", // EDIT:
    body: `
## Why Ad-Hoc Automations Fail at Scale

Connecting SaaS tools with quick point-to-point triggers works at low volume. As transaction counts grow, silent API timeouts, duplicate records, and schema changes create invisible operational debt.

### Engineering Principles for Digital Operations

- **Idempotency & Deduplication**: Repeating a webhook or sync job should never create duplicate invoices or customer records.
- **Observable Failure Queues**: Exceptions must route to an accountable operator with context, not disappear in background logs.
- **Governed AI Checkpoints**: Where language models classify or extract unstructured documents, confidence thresholds and human verification keep accuracy high.

> [EDIT: Customize with real operational metrics or industry examples from your practice.]
`,
  },
  {
    slug: "modernizing-legacy-platforms-without-halting-operations",
    title: "Incremental Modernization: Upgrading Legacy Business Systems Without Disruption", // EDIT:
    date: "2026-08-30", // EDIT:
    category: "Technology & Product", // EDIT:
    readTime: "4 min read", // EDIT:
    excerpt:
      "A practical framework for strangler-pattern refactoring, clean API facades, and phased rollout when mission-critical legacy software cannot simply be switched off.", // EDIT:
    body: `
## The Risk of "Big Bang" Rewrites

Attempting to replace a decade-old operational system all at once exposes the business to prolonged feature freezes, data migration errors, and team adoption fatigue.

### Phased Modernization in Practice

1. **Wrap Core Entities Behind Clean APIs** — Establish a reliable interface layer so new customer portals and automations do not couple directly to legacy database quirks.
2. **Migrate High-Friction Workflows First** — Prioritize modules causing the highest manual rework or customer churn.
3. **Run Parallel Verification** — Validate financial and inventory parity before retiring legacy screens.

> [EDIT: Add TSE Agency technical commentary or link to a future engagement study.]
`,
  },
];

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return insights.find((a) => a.slug === slug);
}
