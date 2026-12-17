// EDIT: replace with my real rates
// All indicative pricing, duration weights, and team role mappings for the Project Blueprint Builder live here.

export interface BlueprintModule {
  id: string;
  solutionSlug: string;
  label: string;
  description: string;
  basePriceInr: number; // EDIT: replace with my real rates
  baseWeeks: number; // EDIT: replace with my real duration
  complexityWeight: number;
  roles: string[];
}

export type BusinessSizeId = "startup" | "sme" | "enterprise";
export type TimelineUrgencyId = "asap" | "1-3-months" | "3-6-months" | "6-plus-months";

export interface BusinessSizeOption {
  id: BusinessSizeId;
  label: string;
  description: string;
  priceMultiplier: number; // EDIT: replace with my real rates
  durationMultiplier: number;
}

export interface TimelineUrgencyOption {
  id: TimelineUrgencyId;
  label: string;
  subtitle: string;
  priceMultiplier: number; // EDIT: replace with my real rates
  durationMultiplier: number;
}

export const blueprintModules: BlueprintModule[] = [
  // 01: Business Strategy & Transformation
  {
    id: "business-audit",
    solutionSlug: "business-strategy-transformation",
    label: "Business Audit & Diagnostics",
    description: "Unit economics, commercial funnel & bottleneck review",
    basePriceInr: 45000, // EDIT: replace with my real rates
    baseWeeks: 2,
    complexityWeight: 1.0,
    roles: ["Strategy Partner", "Commercial Analyst"],
  },
  {
    id: "operating-model",
    solutionSlug: "business-strategy-transformation",
    label: "Operating Model & SOP Design",
    description: "Cross-functional workflows, KPI scorecards & governance",
    basePriceInr: 75000, // EDIT: replace with my real rates
    baseWeeks: 3,
    complexityWeight: 1.1,
    roles: ["Strategy Partner", "Operations Consultant"],
  },
  {
    id: "transformation-roadmap",
    solutionSlug: "business-strategy-transformation",
    label: "Digital Transformation Roadmap",
    description: "Build-vs-buy architecture & phased execution plan",
    basePriceInr: 65000, // EDIT: replace with my real rates
    baseWeeks: 2.5,
    complexityWeight: 1.05,
    roles: ["Strategy Partner", "Principal Architect"],
  },

  // 02: Technology & Product Solutions
  {
    id: "website-platform",
    solutionSlug: "technology-product-solutions",
    label: "Website / Web Platform",
    description: "High-performance custom web app, CMS or client portal",
    basePriceInr: 120000, // EDIT: replace with my real rates
    baseWeeks: 5,
    complexityWeight: 1.15,
    roles: ["Principal Architect", "Full-Stack Engineer", "Product Designer"],
  },
  {
    id: "mobile-app",
    solutionSlug: "technology-product-solutions",
    label: "Mobile App (iOS & Android)",
    description: "Native or cross-platform mobile product with API sync",
    basePriceInr: 240000, // EDIT: replace with my real rates
    baseWeeks: 8,
    complexityWeight: 1.3,
    roles: ["Mobile Engineer", "Backend Engineer", "Product Designer"],
  },
  {
    id: "enterprise-backend",
    solutionSlug: "technology-product-solutions",
    label: "Custom Backend & API Architecture",
    description: "Scalable database modeling, auth & legacy modernization",
    basePriceInr: 160000, // EDIT: replace with my real rates
    baseWeeks: 6,
    complexityWeight: 1.25,
    roles: ["Principal Architect", "Backend Engineer", "QA Lead"],
  },

  // 03: Brand, Marketing & Growth
  {
    id: "brand-identity",
    solutionSlug: "brand-marketing-growth",
    label: "Brand Identity & Positioning",
    description: "Messaging hierarchy, visual system & brand guidelines",
    basePriceInr: 85000, // EDIT: replace with my real rates
    baseWeeks: 3,
    complexityWeight: 1.05,
    roles: ["Brand Strategist", "Senior Visual Designer"],
  },
  {
    id: "ad-campaigns",
    solutionSlug: "brand-marketing-growth",
    label: "Performance Ad Campaigns",
    description: "Paid search/social acquisition funnels & attribution",
    basePriceInr: 55000, // EDIT: replace with my real rates
    baseWeeks: 3,
    complexityWeight: 1.0,
    roles: ["Growth Lead", "Performance Strategist"],
  },
  {
    id: "seo-cro-system",
    solutionSlug: "brand-marketing-growth",
    label: "SEO & Conversion Architecture",
    description: "Technical SEO, landing experimentation & lifecycle CRM",
    basePriceInr: 70000, // EDIT: replace with my real rates
    baseWeeks: 4,
    complexityWeight: 1.05,
    roles: ["Growth Lead", "Conversion Copywriter"],
  },

  // 04: AI, Automation & Digital Operations
  {
    id: "crm-integration",
    solutionSlug: "ai-automation-digital-operations",
    label: "CRM & ERP Integration",
    description: "Bi-directional data sync across sales, billing & ops",
    basePriceInr: 90000, // EDIT: replace with my real rates
    baseWeeks: 3.5,
    complexityWeight: 1.15,
    roles: ["Automation Architect", "Integration Engineer"],
  },
  {
    id: "workflow-automation",
    solutionSlug: "ai-automation-digital-operations",
    label: "Workflow Automation",
    description: "Approvals, invoicing, onboarding & error-handled pipelines",
    basePriceInr: 80000, // EDIT: replace with my real rates
    baseWeeks: 3,
    complexityWeight: 1.1,
    roles: ["Automation Architect", "Operations Engineer"],
  },
  {
    id: "ai-chatbot",
    solutionSlug: "ai-automation-digital-operations",
    label: "AI Chatbot & Knowledge Copilot",
    description: "Private RAG assistant with human-in-the-loop safeguards",
    basePriceInr: 135000, // EDIT: replace with my real rates
    baseWeeks: 4.5,
    complexityWeight: 1.25,
    roles: ["AI Systems Engineer", "Backend Engineer"],
  },
];

export const businessSizes: BusinessSizeOption[] = [
  {
    id: "startup",
    label: "Startup / Emerging Venture",
    description: "1–20 team members · Speed-to-market & lean foundations",
    priceMultiplier: 0.9, // EDIT: replace with my real rates
    durationMultiplier: 0.9,
  },
  {
    id: "sme",
    label: "SME / Mid-Market",
    description: "21–150 team members · Scale, integration & margin optimization",
    priceMultiplier: 1.15, // EDIT: replace with my real rates
    durationMultiplier: 1.05,
  },
  {
    id: "enterprise",
    label: "Enterprise / Multi-Unit",
    description: "150+ team members · Security, compliance & multi-system scale",
    priceMultiplier: 1.55, // EDIT: replace with my real rates
    durationMultiplier: 1.25,
  },
];

export const timelineUrgencies: TimelineUrgencyOption[] = [
  {
    id: "asap",
    label: "ASAP (Accelerated)",
    subtitle: "Parallel workstreams & priority engineering sprint",
    priceMultiplier: 1.22, // EDIT: replace with my real rates
    durationMultiplier: 0.78,
  },
  {
    id: "1-3-months",
    label: "1–3 Months",
    subtitle: "Balanced structured delivery cadence",
    priceMultiplier: 1.0, // EDIT: replace with my real rates
    durationMultiplier: 1.0,
  },
  {
    id: "3-6-months",
    label: "3–6 Months",
    subtitle: "Phased rollout with validation milestones",
    priceMultiplier: 0.96, // EDIT: replace with my real rates
    durationMultiplier: 1.2,
  },
  {
    id: "6-plus-months",
    label: "6+ Months (Roadmap)",
    subtitle: "Multi-quarter transformation partnership",
    priceMultiplier: 0.92, // EDIT: replace with my real rates
    durationMultiplier: 1.45,
  },
];

export interface StageTimelineItem {
  stage: string;
  title: string;
  weeks: number;
}

export interface BlueprintEstimate {
  minInr: number;
  maxInr: number;
  estimatedWeeks: number;
  stageTimeline: StageTimelineItem[];
  recommendedRoles: string[];
  selectedModules: BlueprintModule[];
}

export function calculateBlueprintEstimate({
  moduleIds,
  businessSizeId,
  timelineId,
  solutionCount,
}: {
  moduleIds: string[];
  businessSizeId: BusinessSizeId;
  timelineId: TimelineUrgencyId;
  solutionCount: number;
}): BlueprintEstimate {
  const selectedModules = blueprintModules.filter((m) =>
    moduleIds.includes(m.id)
  );
  const size =
    businessSizes.find((s) => s.id === businessSizeId) ?? businessSizes[1];
  const timeline =
    timelineUrgencies.find((t) => t.id === timelineId) ?? timelineUrgencies[1];

  if (selectedModules.length === 0) {
    return {
      minInr: 0,
      maxInr: 0,
      estimatedWeeks: 0,
      stageTimeline: [
        { stage: "01", title: "Discover", weeks: 0 },
        { stage: "02", title: "Diagnose", weeks: 0 },
        { stage: "03", title: "Design", weeks: 0 },
        { stage: "04", title: "Deliver", weeks: 0 },
        { stage: "05", title: "Deploy", weeks: 0 },
        { stage: "06", title: "Develop", weeks: 0 },
      ],
      recommendedRoles: [],
      selectedModules: [],
    };
  }

  const baseSum = selectedModules.reduce((acc, m) => acc + m.basePriceInr, 0);
  const avgComplexity =
    selectedModules.reduce((acc, m) => acc + m.complexityWeight, 0) /
    selectedModules.length;

  // Cross-division integration factor when combining multiple practices
  const synergyMultiplier = solutionCount > 1 ? 1 + (solutionCount - 1) * 0.06 : 1;

  // Parallel build overlap prevents duration from scaling purely linearly
  const rawWeeks = selectedModules.reduce((acc, m) => acc + m.baseWeeks, 0);
  const overlapFactor = selectedModules.length > 2 ? 0.72 : 0.88;
  const estimatedWeeks = Math.max(
    2,
    Math.round(
      rawWeeks * overlapFactor * size.durationMultiplier * timeline.durationMultiplier
    )
  );

  const midpointInr =
    baseSum *
    size.priceMultiplier *
    timeline.priceMultiplier *
    avgComplexity *
    synergyMultiplier;

  // Round to nearest ₹5,000 for clean executive presentation
  const round5k = (n: number) => Math.max(25000, Math.round(n / 5000) * 5000);
  const minInr = round5k(midpointInr * 0.88);
  const maxInr = round5k(midpointInr * 1.18);

  // Map estimated weeks proportionally across the 6-stage delivery process
  const stageWeights = [
    { stage: "01", title: "Discover", weight: 0.12 },
    { stage: "02", title: "Diagnose", weight: 0.13 },
    { stage: "03", title: "Design", weight: 0.18 },
    { stage: "04", title: "Deliver", weight: 0.35 },
    { stage: "05", title: "Deploy", weight: 0.12 },
    { stage: "06", title: "Develop", weight: 0.1 },
  ];

  const stageTimeline = stageWeights.map((s) => ({
    stage: s.stage,
    title: s.title,
    weeks: Math.max(1, Math.round(estimatedWeeks * s.weight * 10) / 10),
  }));

  const roleSet = new Set<string>(["Engagement Lead"]);
  for (const mod of selectedModules) {
    for (const r of mod.roles) {
      roleSet.add(r);
    }
  }

  return {
    minInr,
    maxInr,
    estimatedWeeks,
    stageTimeline,
    recommendedRoles: Array.from(roleSet),
    selectedModules,
  };
}
