export interface SolutionService {
  icon:
    | "compass"
    | "layers"
    | "barChart3"
    | "shieldCheck"
    | "code2"
    | "smartphone"
    | "database"
    | "globe"
    | "target"
    | "megaphone"
    | "trendingUp"
    | "penTool"
    | "cpu"
    | "workflow"
    | "plugZap"
    | "lineChart";
  title: string;
  description: string;
  bullets?: string[];
}

export interface SolutionChallenge {
  title: string;
  description: string;
}

export interface SolutionFaq {
  question: string;
  answer: string;
}

export interface SolutionWorkItem {
  title: string;
  client: string;
  summary: string;
  image?: string;
  link?: string;
}

export interface SolutionItem {
  slug: string;
  number: string;
  name: string;
  shortDescription: string;
  heroIntro: string;
  overview: {
    title: string;
    body: string;
  };
  services: SolutionService[]; // CARD AREA A
  challenges: SolutionChallenge[]; // 4 Diagnosis cards
  faqs: SolutionFaq[]; // 3 FAQs
  work: SolutionWorkItem[]; // Empty array = show "Our Work in..." placeholder card
}

export const solutions: SolutionItem[] = [
  {
    slug: "business-strategy-transformation",
    number: "01",
    name: "Business Strategy & Transformation",
    shortDescription:
      "Commercial diagnostics, operational optimization, and transformation…",
    heroIntro:
      "We partner with founders and executive teams to diagnose commercial bottlenecks, sharpen operating models, and execute structured transformation programs.", // EDIT:
    overview: {
      title: "Strategic Rationale & Commercial Objective",
      body: "Sustainable growth requires alignment between market positioning, unit economics, and internal execution. TSE's Business Strategy & Transformation division conducts rigorous operational and commercial diagnostics before designing practical transformation roadmaps. We replace abstract advisory decks with measurable operating cadences, governance structures, and accountable execution milestones.", // EDIT:
    },
    services: [
      {
        icon: "compass",
        title: "Commercial & Operating Diagnostics", // EDIT:
        description:
          "Structured assessment of revenue drivers, margin leakage, pricing architecture, and cross-functional bottlenecks.", // EDIT:
        bullets: [
          "Unit economics & margin mapping", // EDIT:
          "Go-to-market funnel audit", // EDIT:
          "Executive priority roadmap", // EDIT:
        ],
      },
      {
        icon: "layers",
        title: "Operating Model & Process Design", // EDIT:
        description:
          "Redesigning core operational workflows, accountability matrices, and decision cadences for predictable scale.", // EDIT:
        bullets: [
          "SOPs & governance frameworks", // EDIT:
          "Cross-team handoff architecture", // EDIT:
          "Capacity & resource planning", // EDIT:
        ],
      },
      {
        icon: "barChart3",
        title: "Digital Transformation Roadmapping", // EDIT:
        description:
          "Vendor-neutral technology evaluation, build-vs-buy analysis, and phased modernization sequencing.", // EDIT:
        bullets: [
          "Systems & capability gap audit", // EDIT:
          "ROI-prioritized investment plan", // EDIT:
          "Change management enablement", // EDIT:
        ],
      },
      {
        icon: "shieldCheck",
        title: "Executive Advisory & KPI Systems", // EDIT:
        description:
          "Implementing clear management scorecards and quarterly review rhythms to sustain post-transformation gains.", // EDIT:
        bullets: [
          "Leadership KPI instrumentation", // EDIT:
          "Quarterly execution reviews", // EDIT:
          "Risk & contingency modeling", // EDIT:
        ],
      },
    ],
    challenges: [
      {
        title: "Stalled Revenue Despite High Effort", // EDIT:
        description:
          "Sales activity and headcount increase, yet net margin and predictable recurring growth fail to compound proportionally.", // EDIT:
      },
      {
        title: "Operational Friction Across Teams", // EDIT:
        description:
          "Unclear ownership between commercial, operations, and delivery functions creates rework, delays, and inconsistent client outcomes.", // EDIT:
      },
      {
        title: "Unstructured Technology Spend", // EDIT:
        description:
          "Disconnected software subscriptions and ad-hoc initiatives drain capital without advancing strategic capabilities.", // EDIT:
      },
      {
        title: "Founder & Leadership Bottlenecks", // EDIT:
        description:
          "Critical operational decisions escalate to senior leadership due to missing playbooks, metrics, and delegated authority.", // EDIT:
      },
    ],
    faqs: [
      {
        question: "How does a strategy engagement begin with TSE Agency?", // EDIT:
        answer:
          "Every engagement begins with a focused Diagnostic Phase where we review commercial performance, interview key stakeholders, and map core operational workflows before committing to a multi-phase transformation plan.", // EDIT:
      },
      {
        question: "Do you stay involved during implementation or only deliver recommendations?", // EDIT:
        answer:
          "Unlike pure advisory firms, TSE remains accountable through execution—coordinating directly with our Technology, Growth, and Automation practices or embedding alongside your internal leadership team.", // EDIT:
      },
      {
        question: "What size and stage of business is best suited for this practice?", // EDIT:
        answer:
          "We work with [SMEs / startups / enterprises – EDIT] navigating inflection points such as post-product-market fit scaling, multi-location expansion, or operational modernization.", // EDIT:
      },
    ],
    work: [],
  },
  {
    slug: "technology-product-solutions",
    number: "02",
    name: "Technology & Product Solutions",
    shortDescription:
      "Web platforms, custom mobile applications, and enterprise digital…",
    heroIntro:
      "We design, develop and implement digital products and technology solutions that help businesses improve experiences, streamline processes and build scalable digital capabilities.",
    overview: {
      title: "Strategic Rationale & Commercial Objective",
      body: "Modern businesses require robust, maintainable, and secure technology foundations that scale cleanly with transaction volume. TSE's Technology & Product Solutions division engineers custom web applications, native and hybrid mobile software, enterprise backends, and responsive digital interfaces. We prioritize clean software architecture, rigorous data modeling, security, and delightful user ergonomics over fragile shortcuts.",
    },
    services: [
      {
        icon: "globe",
        title: "Web Platforms & Custom Portals", // EDIT:
        description:
          "High-performance web applications, customer portals, and internal operational dashboards engineered for reliability and speed.", // EDIT:
        bullets: [
          "Next.js & TypeScript architectures", // EDIT:
          "Role-based access & audit trails", // EDIT:
          "Accessible, responsive UI systems", // EDIT:
        ],
      },
      {
        icon: "smartphone",
        title: "Native & Cross-Platform Mobile Apps", // EDIT:
        description:
          "Intuitive iOS and Android applications built for customer engagement, field operations, and real-time service delivery.", // EDIT:
        bullets: [
          "Offline-capable field workflows", // EDIT:
          "Push notifications & telemetry", // EDIT:
          "App Store & Play Store release", // EDIT:
        ],
      },
      {
        icon: "database",
        title: "Enterprise Backends & API Engineering", // EDIT:
        description:
          "Resilient server infrastructure, relational data modeling, and secure API layers connecting core business platforms.", // EDIT:
        bullets: [
          "Clean REST & GraphQL APIs", // EDIT:
          "Payment, ERP & CRM integrations", // EDIT:
          "Cloud-native deployment pipelines", // EDIT:
        ],
      },
      {
        icon: "code2",
        title: "Product UX/UI & System Modernization", // EDIT:
        description:
          "User-centered interface design and incremental refactoring of legacy applications without disrupting live operations.", // EDIT:
        bullets: [
          "Design systems & prototyping", // EDIT:
          "Legacy codebase modernization", // EDIT:
          "Security & performance hardening", // EDIT:
        ],
      },
    ],
    challenges: [
      {
        title: "Legacy Software Limitations",
        description:
          "Aging proprietary systems fail to integrate with modern cloud services, exhibit high maintenance costs, and slow down commercial agility.",
      },
      {
        title: "Poor User Experience & High Churn",
        description:
          "Clunky, confusing digital interfaces frustrate internal teams and external customers, driving conversion drops and adoption resistance.",
      },
      {
        title: "Disparate Systems Lacking Interoperability",
        description:
          "Mission-critical data is trapped across isolated software silos requiring manual re-entry and prone to costly synchronization errors.",
      },
      {
        title: "Inability to Scale Reliably",
        description:
          "Architecture built for pilot stages breaks under increased traffic, concurrent users, or heightened compliance demands.",
      },
    ],
    faqs: [
      {
        question: "Do you build custom software or customize off-the-shelf platforms?",
        answer:
          "We evaluate both paths objectively based on commercial utility. Where pre-built enterprise software meets your requirements, we integrate and configure it efficiently. Where your business model requires unique competitive advantage, we engineer proprietary custom software.",
      },
      {
        question: "What technology stack does TSE utilize?",
        answer:
          "[EDIT: Specify your primary stack, e.g., TypeScript, React/Next.js, Node.js, Python, PostgreSQL, AWS/GCP, and mobile frameworks.]",
      },
      {
        question: "Who owns the intellectual property and code upon project delivery?",
        answer:
          "[EDIT: Confirm IP ownership policy, e.g., Upon final milestone completion and settlement, 100% of custom source code, repositories, and intellectual property transfer to the client.]",
      },
    ],
    work: [],
  },
  {
    slug: "brand-marketing-growth",
    number: "03",
    name: "Brand, Marketing & Growth",
    shortDescription:
      "Commercial brand positioning, acquisition systems, and performance…",
    heroIntro:
      "We build authoritative brand positioning, high-converting digital touchpoints, and measurable acquisition systems that compound commercial demand.", // EDIT:
    overview: {
      title: "Strategic Rationale & Commercial Objective",
      body: "Disconnected creative campaigns rarely produce durable pipeline growth. TSE's Brand, Marketing & Growth division aligns market positioning, visual identity, web conversion architecture, and performance analytics into one coherent revenue system. Every asset and campaign is structured to lower acquisition friction, command pricing power, and build institutional trust.", // EDIT:
    },
    services: [
      {
        icon: "target",
        title: "Commercial Brand Positioning", // EDIT:
        description:
          "Articulating clear value propositions, messaging hierarchies, and differentiation that resonate with decision-makers.", // EDIT:
        bullets: [
          "Ideal customer profile & messaging", // EDIT:
          "Category & competitive positioning", // EDIT:
          "Executive narrative & pitch assets", // EDIT:
        ],
      },
      {
        icon: "penTool",
        title: "Visual Identity & Design Systems", // EDIT:
        description:
          "Cohesive typography, color systems, and digital brand guidelines built for authority across web and print.", // EDIT:
        bullets: [
          "Brand identity & guideline books", // EDIT:
          "Digital design component libraries", // EDIT:
          "Sales & collateral templates", // EDIT:
        ],
      },
      {
        icon: "megaphone",
        title: "Demand & Acquisition Architecture", // EDIT:
        description:
          "Structured search, content, and paid acquisition programs engineered around verified pipeline attribution.", // EDIT:
        bullets: [
          "Technical SEO & content architecture", // EDIT:
          "Paid search & B2B campaign funnels", // EDIT:
          "Landing page experimentation", // EDIT:
        ],
      },
      {
        icon: "trendingUp",
        title: "Conversion & Lifecycle Optimization", // EDIT:
        description:
          "Refining buyer journeys, CRM nurture sequences, and analytics instrumentation to maximize lifetime value.", // EDIT:
        bullets: [
          "GA4 & server-side attribution", // EDIT:
          "Lead scoring & CRM handoff", // EDIT:
          "Retention & lifecycle campaigns", // EDIT:
        ],
      },
    ],
    challenges: [
      {
        title: "Inconsistent Brand Perception", // EDIT:
        description:
          "Outdated visuals and fragmented messaging undermine credibility when pitching enterprise buyers or premium market segments.", // EDIT:
      },
      {
        title: "High Acquisition Cost & Low Conversion", // EDIT:
        description:
          "Paid and organic traffic arrives at slow, generic landing experiences that fail to qualify or convert serious prospects.", // EDIT:
      },
      {
        title: "Opaque Marketing Attribution", // EDIT:
        description:
          "Leadership lacks clear visibility into which channels, campaigns, and content assets generate qualified pipeline.", // EDIT:
      },
      {
        title: "Sales & Marketing Misalignment", // EDIT:
        description:
          "Marketing metrics focus on vanity impressions while sales teams lack qualified conversations and enablement collateral.", // EDIT:
      },
    ],
    faqs: [
      {
        question: "Do you handle both brand strategy and ongoing growth execution?", // EDIT:
        answer:
          "Yes. We establish the foundational brand positioning and web conversion layer first, then manage or enable ongoing demand generation and lifecycle optimization.", // EDIT:
      },
      {
        question: "How do you measure success for Brand, Marketing & Growth engagements?", // EDIT:
        answer:
          "We anchor reporting to commercial indicators—qualified enquiry volume, conversion rates, customer acquisition cost, and pipeline contribution—rather than surface-level reach.", // EDIT:
      },
      {
        question: "Can this practice integrate directly with our existing CRM?", // EDIT:
        answer:
          "Yes. Our team connects web forms, analytics events, and campaign tracking directly into HubSpot, Salesforce, Zoho, or custom internal CRMs.", // EDIT:
      },
    ],
    work: [],
  },
  {
    slug: "ai-automation-digital-operations",
    number: "04",
    name: "AI, Automation & Digital Operations",
    shortDescription:
      "Workflow orchestration, cross-system integrations, and data…",
    heroIntro:
      "We eliminate repetitive manual operations through resilient workflow automation, cross-system integrations, and governed applied AI systems.", // EDIT:
    overview: {
      title: "Strategic Rationale & Commercial Objective",
      body: "Operational drag erodes margins faster than market competition. TSE's AI, Automation & Digital Operations division connects disparate business tools, automates high-volume back-office workflows, and deploys practical AI assistants grounded in your proprietary operational data. We focus on deterministic reliability, human-in-the-loop safeguards, and measurable hours reclaimed.", // EDIT:
    },
    services: [
      {
        icon: "workflow",
        title: "End-to-End Workflow Orchestration", // EDIT:
        description:
          "Automating multi-step approvals, document generation, invoicing, and onboarding pipelines across departments.", // EDIT:
        bullets: [
          "Event-driven process automation", // EDIT:
          "Error handling & retry queues", // EDIT:
          "Audit logging & exception alerts", // EDIT:
        ],
      },
      {
        icon: "plugZap",
        title: "Cross-System API & Data Integrations", // EDIT:
        description:
          "Synchronizing ERP, CRM, accounting, inventory, and support platforms into a single reliable source of truth.", // EDIT:
        bullets: [
          "Bi-directional ERP/CRM sync", // EDIT:
          "Webhook & middleware pipelines", // EDIT:
          "Data validation & deduplication", // EDIT:
        ],
      },
      {
        icon: "cpu",
        title: "Applied AI Copilots & Knowledge Systems", // EDIT:
        description:
          "Private retrieval-augmented AI tools that accelerate document triage, support operations, and internal research.", // EDIT:
        bullets: [
          "Private document search & RAG", // EDIT:
          "Structured extraction & routing", // EDIT:
          "Human-in-the-loop review gates", // EDIT:
        ],
      },
      {
        icon: "lineChart",
        title: "Operational Telemetry & Reporting", // EDIT:
        description:
          "Automated executive reporting pipelines consolidating live operational and financial metrics without spreadsheet sprawl.", // EDIT:
        bullets: [
          "Automated daily/weekly digests", // EDIT:
          "Data warehouse synchronization", // EDIT:
          "SLA breach & anomaly detection", // EDIT:
        ],
      },
    ],
    challenges: [
      {
        title: "Manual Copy-Paste Operations", // EDIT:
        description:
          "Skilled teams spend hours transferring orders, invoices, and customer records manually across spreadsheets and disconnected apps.", // EDIT:
      },
      {
        title: "Fragile No-Code Patchworks", // EDIT:
        description:
          "Untested ad-hoc automations break silently under volume spikes, leaving missing records and unmonitored operational gaps.", // EDIT:
      },
      {
        title: "Slow Document & Support Triage", // EDIT:
        description:
          "High volumes of incoming PDFs, emails, and service tickets delay response times and strain support capacity.", // EDIT:
      },
      {
        title: "Fragmented Operational Reporting", // EDIT:
        description:
          "Leadership waits days for manually compiled spreadsheet reports that are already outdated upon arrival.", // EDIT:
      },
    ],
    faqs: [
      {
        question: "How do you ensure AI deployments remain accurate and secure?", // EDIT:
        answer:
          "We keep proprietary data isolated within governed environments, enforce citation-backed retrieval, and place human approval gates around high-stakes customer or financial actions.", // EDIT:
      },
      {
        question: "Do you build custom automation code or use platforms like n8n and Make?", // EDIT:
        answer:
          "We select the right layer for the workload—combining maintainable orchestration platforms for rapid SaaS connectivity with custom TypeScript or Python services where strict SLAs or complex logic apply.", // EDIT:
      },
      {
        question: "What operational ROI can we expect from automation initiatives?", // EDIT:
        answer:
          "Before building, we baseline current process hours, error rates, and cycle times so every automation ships with clear efficiency and reliability targets.", // EDIT:
      },
    ],
    work: [],
  },
];

export function getSolutionBySlug(slug: string): SolutionItem | undefined {
  return solutions.find((s) => s.slug === slug);
}
