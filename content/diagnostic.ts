export type DiagnosticAxisId =
  | "strategy"
  | "technology"
  | "brand"
  | "automation";

export interface DiagnosticAxisMeta {
  id: DiagnosticAxisId;
  label: string;
  shortLabel: string;
  solutionSlug: string;
  solutionName: string;
}

export interface DiagnosticQuestion {
  id: string;
  axis: DiagnosticAxisId;
  theme: string;
  question: string;
  lowAnchor: string;
  highAnchor: string;
  weight: number; // EDIT: adjust scoring weight per question
  gapHeadline: string;
  gapAdvice: string;
}

export const diagnosticAxes: DiagnosticAxisMeta[] = [
  {
    id: "strategy",
    label: "Strategy & Operations",
    shortLabel: "Strategy",
    solutionSlug: "business-strategy-transformation",
    solutionName: "Business Strategy & Transformation",
  },
  {
    id: "technology",
    label: "Technology & Product",
    shortLabel: "Technology",
    solutionSlug: "technology-product-solutions",
    solutionName: "Technology & Product Solutions",
  },
  {
    id: "brand",
    label: "Brand & Growth",
    shortLabel: "Brand & Growth",
    solutionSlug: "brand-marketing-growth",
    solutionName: "Brand, Marketing & Growth",
  },
  {
    id: "automation",
    label: "Automation & AI",
    shortLabel: "Automation & AI",
    solutionSlug: "ai-automation-digital-operations",
    solutionName: "AI, Automation & Digital Operations",
  },
];

export const diagnosticQuestions: DiagnosticQuestion[] = [
  // Strategy & Operations (3 questions)
  {
    id: "q1",
    axis: "strategy",
    theme: "Unit Economics & Revenue Clarity",
    question:
      "How clearly can your leadership team track net margin and acquisition payback by product or service line?",
    lowAnchor: "No reliable margin visibility",
    highAnchor: "Real-time unit economics tracked",
    weight: 1.1, // EDIT:
    gapHeadline: "Opaque Unit Economics & Margin Leakage",
    gapAdvice:
      "Commercial diagnostics and KPI scorecards will isolate unprofitable segments and tighten pricing discipline.",
  },
  {
    id: "q2",
    axis: "strategy",
    theme: "Operational Friction Across Teams",
    question:
      "How smoothly do handoffs occur between sales, operations, and delivery without leadership intervention?",
    lowAnchor: "Frequent escalations & rework",
    highAnchor: "Documented, autonomous execution",
    weight: 1.0, // EDIT:
    gapHeadline: "Cross-Team Operational Friction",
    gapAdvice:
      "Standardizing operating playbooks and clear accountability gates reduces leadership bottlenecks.",
  },
  {
    id: "q3",
    axis: "strategy",
    theme: "Technology Investment Alignment",
    question:
      "How well do your current software tools and vendor initiatives align with measurable business priorities?",
    lowAnchor: "Ad-hoc spend with low ROI",
    highAnchor: "Prioritized roadmap tied to outcomes",
    weight: 1.0, // EDIT:
    gapHeadline: "Unstructured Technology Spend",
    gapAdvice:
      "A vendor-neutral transformation roadmap prevents fragmented tool sprawl and aligns capital with ROI.",
  },

  // Technology & Product (3 questions)
  {
    id: "q4",
    axis: "technology",
    theme: "Legacy Software Limitations",
    question:
      "How easily can your core web, mobile, or internal software systems adapt to new commercial requirements?",
    lowAnchor: "Rigid legacy systems slow us down",
    highAnchor: "Modular, modern architecture",
    weight: 1.15, // EDIT:
    gapHeadline: "Legacy Software Limitations",
    gapAdvice:
      "Incremental system modernization and clean API layers restore release velocity without disrupting operations.",
  },
  {
    id: "q5",
    axis: "technology",
    theme: "User Experience & Churn",
    question:
      "How intuitive and conversion-friendly are your customer portals, digital products, and internal interfaces?",
    lowAnchor: "Clunky UX drives drop-offs",
    highAnchor: "Fast, accessible & trusted UX",
    weight: 1.1, // EDIT:
    gapHeadline: "Poor User Experience & High Churn",
    gapAdvice:
      "User-centered product redesign and responsive engineering remove friction from onboarding and checkout.",
  },
  {
    id: "q6",
    axis: "technology",
    theme: "Inability to Scale Reliably",
    question:
      "How confidently does your technical infrastructure handle traffic spikes, concurrent users, and security checks?",
    lowAnchor: "Fragile under load or audits",
    highAnchor: "Resilient, cloud-native & secure",
    weight: 1.1, // EDIT:
    gapHeadline: "Inability to Scale Reliably",
    gapAdvice:
      "Hardened data modeling, automated CI/CD, and cloud scalability prepare your platform for enterprise demand.",
  },

  // Brand & Growth (3 questions)
  {
    id: "q7",
    axis: "brand",
    theme: "Commercial Brand Positioning",
    question:
      "How strongly does your digital brand authority justify premium pricing to enterprise or high-value buyers?",
    lowAnchor: "Generic look weakens trust",
    highAnchor: "Distinctive category authority",
    weight: 1.0, // EDIT:
    gapHeadline: "Inconsistent Brand Perception",
    gapAdvice:
      "Sharp commercial positioning and an authoritative visual identity strengthen buyer confidence early.",
  },
  {
    id: "q8",
    axis: "brand",
    theme: "Acquisition & Conversion Systems",
    question:
      "How consistently does your website convert qualified visitors into structured pipeline conversations?",
    lowAnchor: "Low conversion & weak intent",
    highAnchor: "Predictable qualified pipeline",
    weight: 1.05, // EDIT:
    gapHeadline: "High Acquisition Cost & Low Conversion",
    gapAdvice:
      "Conversion-focused landing architecture and intent-aligned search/paid funnels reduce wasted spend.",
  },
  {
    id: "q9",
    axis: "brand",
    theme: "Marketing Attribution & CRM Loop",
    question:
      "How accurately can you attribute revenue and qualified enquiries back to specific campaigns and channels?",
    lowAnchor: "No reliable attribution data",
    highAnchor: "Full-funnel CRM attribution",
    weight: 0.95, // EDIT:
    gapHeadline: "Opaque Marketing Attribution",
    gapAdvice:
      "Server-side analytics and closed-loop CRM tracking turn marketing spend into accountable pipeline.",
  },

  // Automation & AI (3 questions)
  {
    id: "q10",
    axis: "automation",
    theme: "Disparate Systems Lacking Interoperability",
    question:
      "How seamlessly do your CRM, ERP, billing, and operational platforms share live data without manual re-entry?",
    lowAnchor: "Heavy copy-paste across silos",
    highAnchor: "Automated bi-directional sync",
    weight: 1.15, // EDIT:
    gapHeadline: "Disparate Systems Lacking Interoperability",
    gapAdvice:
      "Middleware integrations and webhook pipelines eliminate manual CSV imports and reconciliation errors.",
  },
  {
    id: "q11",
    axis: "automation",
    theme: "Workflow Reliability & Manual Load",
    question:
      "How automated are repetitive approvals, client onboarding, invoicing, and daily reporting routines?",
    lowAnchor: "Mostly manual spreadsheets",
    highAnchor: "Monitored, automated workflows",
    weight: 1.05, // EDIT:
    gapHeadline: "Manual Copy-Paste Operations",
    gapAdvice:
      "Event-driven workflow orchestration with exception alerts reclaims operational hours reliably.",
  },
  {
    id: "q12",
    axis: "automation",
    theme: "Applied AI & Knowledge Retrieval",
    question:
      "How effectively does your team leverage governed AI tools for document triage, support, or internal knowledge?",
    lowAnchor: "Unstructured or unused AI",
    highAnchor: "Private, human-verified AI copilots",
    weight: 0.95, // EDIT:
    gapHeadline: "Slow Document & Support Triage",
    gapAdvice:
      "Private retrieval-augmented AI systems accelerate response cycles while enforcing human approval gates.",
  },
];

export const scaleLabels = [
  { value: 1, label: "Critical Gap" },
  { value: 2, label: "Fragile" },
  { value: 3, label: "Developing" },
  { value: 4, label: "Strong" },
  { value: 5, label: "Best-in-Class" },
];

export interface AxisScore {
  axis: DiagnosticAxisId;
  label: string;
  shortLabel: string;
  score: number; // 0-100
  solutionSlug: string;
  solutionName: string;
}

export interface DiagnosticGap {
  questionId: string;
  axis: DiagnosticAxisId;
  axisLabel: string;
  score: number;
  headline: string;
  advice: string;
  solutionSlug: string;
  solutionName: string;
}

export interface DiagnosticResult {
  overallScore: number; // 0-100
  maturityLabel: string;
  axisScores: AxisScore[];
  biggestGaps: DiagnosticGap[];
  recommendedSolutions: AxisScore[];
}

export function computeDiagnosticResult(
  answers: Record<string, number>
): DiagnosticResult {
  const axisScores: AxisScore[] = diagnosticAxes.map((axisMeta) => {
    const qs = diagnosticQuestions.filter((q) => q.axis === axisMeta.id);
    let weightedSum = 0;
    let maxWeighted = 0;

    for (const q of qs) {
      const val = answers[q.id] ?? 3;
      weightedSum += val * q.weight;
      maxWeighted += 5 * q.weight;
    }

    const score = maxWeighted > 0 ? Math.round((weightedSum / maxWeighted) * 100) : 0;

    return {
      axis: axisMeta.id,
      label: axisMeta.label,
      shortLabel: axisMeta.shortLabel,
      score,
      solutionSlug: axisMeta.solutionSlug,
      solutionName: axisMeta.solutionName,
    };
  });

  const overallScore = Math.round(
    axisScores.reduce((acc, a) => acc + a.score, 0) / axisScores.length
  );

  let maturityLabel = "Needs Immediate Foundation Work";
  if (overallScore >= 80) maturityLabel = "High Operational & Digital Maturity";
  else if (overallScore >= 60) maturityLabel = "Growth-Ready with Targeted Gaps";
  else if (overallScore >= 40) maturityLabel = "Transitional – Friction Slowing Scale";

  // Find biggest 2 gaps (lowest answered scores, weighted by importance)
  const scoredQuestions: DiagnosticGap[] = diagnosticQuestions
    .map((q) => {
      const axisMeta = diagnosticAxes.find((a) => a.id === q.axis)!;
      const raw = answers[q.id] ?? 3;
      return {
        questionId: q.id,
        axis: q.axis,
        axisLabel: axisMeta.label,
        score: raw,
        headline: q.gapHeadline,
        advice: q.gapAdvice,
        solutionSlug: axisMeta.solutionSlug,
        solutionName: axisMeta.solutionName,
        priorityRank: raw / q.weight,
      };
    })
    .sort((a, b) => a.priorityRank - b.priorityRank);

  const biggestGaps = scoredQuestions.slice(0, 2);

  // Recommend lowest-scoring 2 practice divisions
  const recommendedSolutions = [...axisScores]
    .sort((a, b) => a.score - b.score)
    .slice(0, 2);

  return {
    overallScore,
    maturityLabel,
    axisScores,
    biggestGaps,
    recommendedSolutions,
  };
}
