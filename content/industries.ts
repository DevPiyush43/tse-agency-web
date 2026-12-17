export interface IndustryChallenge {
  title: string;
  description: string;
}

export interface IndustryFaq {
  question: string;
  answer: string;
}

export interface IndustryItem {
  slug: string;
  name: string;
  column: 1 | 2;
  shortDescription: string;
  heroIntro: string;
  overview: string;
  challenges: IndustryChallenge[];
  relevantSolutions: string[]; // slugs referencing /content/solutions.ts
  faqs: IndustryFaq[];
}

export const industries: IndustryItem[] = [
  {
    slug: "manufacturing-industrial",
    name: "Manufacturing & Industrial",
    column: 1,
    shortDescription:
      "Supply chain visibility, dealer portals, and plant-to-ERP operational automation.", // EDIT:
    heroIntro:
      "We help manufacturers and industrial distributors modernize order workflows, connect plant operations to enterprise software, and build B2B digital portals.", // EDIT:
    overview:
      "Industrial enterprises face mounting pressure to digitize dealer ordering, inventory tracking, and production reporting without disrupting established shop-floor operations. TSE Agency pairs operational advisory with resilient custom portals and ERP integrations.", // EDIT:
    challenges: [
      {
        title: "Manual Dealer & Distributor Ordering", // EDIT:
        description:
          "Orders arriving via phone, spreadsheets, and email delay fulfillment and introduce pricing or SKU errors.", // EDIT:
      },
      {
        title: "Disconnected Plant & ERP Data", // EDIT:
        description:
          "Inventory, dispatch, and accounting systems operate in silos, obscuring real-time stock and margin visibility.", // EDIT:
      },
      {
        title: "Legacy Quotation & Spec Workflows", // EDIT:
        description:
          "Complex custom quoting cycles take days instead of hours due to fragmented engineering and pricing sheets.", // EDIT:
      },
      {
        title: "Outdated B2B Brand Presence", // EDIT:
        description:
          "Global procurement buyers evaluate suppliers digitally before engaging sales engineers.", // EDIT:
      },
    ],
    relevantSolutions: [
      "technology-product-solutions",
      "ai-automation-digital-operations",
      "business-strategy-transformation",
    ],
    faqs: [
      {
        question: "Can TSE integrate custom dealer portals with our existing ERP?", // EDIT:
        answer:
          "Yes. We build middleware and API connectors that synchronize inventory, pricing tiers, and order status with SAP, Tally, Zoho, or custom ERPs. [EDIT]", // EDIT:
      },
      {
        question: "How do you roll out digital tools without halting plant operations?", // EDIT:
        answer:
          "We deploy in phased, parallel-run stages with role-specific training so teams validate accuracy before retiring manual steps. [EDIT]", // EDIT:
      },
    ],
  },
  {
    slug: "retail-ecommerce",
    name: "Retail & E-commerce",
    column: 1,
    shortDescription:
      "Omnichannel commerce platforms, retention systems, and inventory orchestration.", // EDIT:
    heroIntro:
      "We architect high-converting storefronts, unified inventory pipelines, and lifecycle growth systems for modern retail and direct-to-consumer brands.", // EDIT:
    overview:
      "Margin pressure in retail demands faster storefront performance, accurate multi-warehouse synchronization, and disciplined customer retention. TSE combines custom commerce engineering with conversion-focused brand and marketing systems.", // EDIT:
    challenges: [
      {
        title: "Slow, Template-Bound Storefronts", // EDIT:
        description:
          "Bloated themes and plugin conflicts degrade mobile page speed and suppress checkout conversion.", // EDIT:
      },
      {
        title: "Channel & Inventory Overselling", // EDIT:
        description:
          "Webstores, marketplaces, and physical outlets fail to sync stock levels in real time.", // EDIT:
      },
      {
        title: "Rising Customer Acquisition Costs", // EDIT:
        description:
          "Over-reliance on paid ads without strong retention, CRM segmentation, or repeat-purchase loops erodes unit economics.", // EDIT:
      },
      {
        title: "Manual Returns & Reconciliation", // EDIT:
        description:
          "Finance and support teams spend excessive hours matching payouts, COD settlements, and return authorizations.", // EDIT:
      },
    ],
    relevantSolutions: [
      "technology-product-solutions",
      "brand-marketing-growth",
      "ai-automation-digital-operations",
    ],
    faqs: [
      {
        question: "Do you work with Shopify, headless commerce, or custom builds?", // EDIT:
        answer:
          "We evaluate order volume, catalog complexity, and integration needs to recommend either structured Shopify Plus architectures or custom headless Next.js storefronts. [EDIT]", // EDIT:
      },
      {
        question: "Can you automate post-purchase CRM and fulfillment notifications?", // EDIT:
        answer:
          "Yes, we connect storefront events to logistics providers, ERP accounting, and lifecycle messaging pipelines. [EDIT]", // EDIT:
      },
    ],
  },
  {
    slug: "education-learning",
    name: "Education & Learning",
    column: 1,
    shortDescription:
      "Learning platforms, student admissions funnels, and academic administration systems.", // EDIT:
    heroIntro:
      "We partner with institutions, training academies, and edtech ventures to build scalable learning platforms and streamline student lifecycle operations.", // EDIT:
    overview:
      "Educational organizations must balance engaging digital learning experiences with rigorous administrative, assessment, and admissions workflows. TSE delivers accessible web and mobile learning products backed by automated student operations.", // EDIT:
    challenges: [
      {
        title: "Fragmented Admissions & Fee Tracking", // EDIT:
        description:
          "Enquiries, counseling follow-ups, enrollment documents, and fee schedules reside across disconnected spreadsheets.", // EDIT:
      },
      {
        title: "Rigid Off-the-Shelf LMS Tools", // EDIT:
        description:
          "Generic learning portals fail to reflect bespoke pedagogy, cohort workflows, or institutional branding.", // EDIT:
      },
      {
        title: "Low Student Engagement & Completion", // EDIT:
        description:
          "Clunky mobile interfaces and lack of progress telemetry reduce learner retention across cohorts.", // EDIT:
      },
      {
        title: "Administrative Staff Overload", // EDIT:
        description:
          "Faculty and coordinators lose hours to manual attendance, certificate generation, and support queries.", // EDIT:
      },
    ],
    relevantSolutions: [
      "technology-product-solutions",
      "brand-marketing-growth",
      "ai-automation-digital-operations",
    ],
    faqs: [
      {
        question: "Can you build custom student portals and cohort LMS applications?", // EDIT:
        answer:
          "Yes. We engineer custom web and mobile learning environments with role-based access for students, faculty, and administrators. [EDIT]", // EDIT:
      },
      {
        question: "How do you handle admissions enquiry automation?", // EDIT:
        answer:
          "We connect inquiry capture directly to CRM pipelines with automated counselor routing, document checklists, and status tracking. [EDIT]", // EDIT:
      },
    ],
  },
  {
    slug: "startups-emerging-ventures",
    name: "Startups & Emerging Ventures",
    column: 1,
    shortDescription:
      "MVP architecture, commercial positioning, and scalable operational foundations.", // EDIT:
    heroIntro:
      "We act as a strategic product and technology partner for founders turning validated market insights into resilient commercial platforms.", // EDIT:
    overview:
      "Early and growth-stage ventures cannot afford fragile prototypes that require complete rewrites after initial traction. TSE Agency builds production-grade MVPs, establishes authoritative brand positioning, and designs lean automated operations.", // EDIT:
    challenges: [
      {
        title: "Technical Debt From Rapid Prototypes", // EDIT:
        description:
          "Rushed early codebases break under enterprise onboarding, security reviews, or rapid feature iteration.", // EDIT:
      },
      {
        title: "Unclear Commercial Positioning", // EDIT:
        description:
          "Strong technical products struggle to close B2B or institutional buyers due to unfocused messaging.", // EDIT:
      },
      {
        title: "Founder Bandwidth Dilution", // EDIT:
        description:
          "Founders get pulled into coordinating disparate freelancers across design, backend, and growth.", // EDIT:
      },
      {
        title: "Unautomated Early Operations", // EDIT:
        description:
          "Customer onboarding and billing remain manual, limiting how fast revenue can scale.", // EDIT:
      },
    ],
    relevantSolutions: [
      "business-strategy-transformation",
      "technology-product-solutions",
      "brand-marketing-growth",
    ],
    faqs: [
      {
        question: "Do you work with pre-seed founders or funded Series A/B teams?", // EDIT:
        answer:
          "We support both funded ventures accelerating product delivery and established founders launching new digital business units. [EDIT]", // EDIT:
      },
      {
        question: "How fast can a structured MVP reach production?", // EDIT:
        answer:
          "Depending on scope and integrations, core product releases are typically structured into 6-to-12 week phased milestones. [EDIT]", // EDIT:
      },
    ],
  },
  {
    slug: "food-hospitality",
    name: "Food & Hospitality",
    column: 2,
    shortDescription:
      "Direct ordering systems, multi-outlet operations, and guest loyalty platforms.", // EDIT:
    heroIntro:
      "We help hospitality groups, F&B brands, and multi-outlet operators reclaim direct guest relationships and standardize back-of-house digital operations.", // EDIT:
    overview:
      "High aggregator commissions and inconsistent outlet workflows squeeze hospitality margins. TSE builds direct digital ordering and reservation experiences while automating multi-location inventory, vendor, and guest CRM workflows.", // EDIT:
    challenges: [
      {
        title: "Aggregator Margin Erosion", // EDIT:
        description:
          "Heavy dependence on third-party delivery platforms reduces net profitability and hides customer data.", // EDIT:
      },
      {
        title: "Inconsistent Multi-Outlet Reporting", // EDIT:
        description:
          "POS, procurement, and wastage metrics vary across locations without unified executive visibility.", // EDIT:
      },
      {
        title: "Fragmented Guest Loyalty & Reservations", // EDIT:
        description:
          "Booking, table management, and repeat guest incentives fail to work together smoothly.", // EDIT:
      },
      {
        title: "Manual Supplier & Kitchen Workflows", // EDIT:
        description:
          "Purchase orders and outlet reconciliations consume manager time every evening.", // EDIT:
      },
    ],
    relevantSolutions: [
      "technology-product-solutions",
      "brand-marketing-growth",
      "ai-automation-digital-operations",
    ],
    faqs: [
      {
        question: "Can you integrate direct ordering with our existing POS system?", // EDIT:
        answer:
          "Yes, we design web and mobile ordering experiences synchronized with major POS and kitchen display systems. [EDIT]", // EDIT:
      },
      {
        question: "How do you help hospitality brands increase direct bookings?", // EDIT:
        answer:
          "By combining fast, mobile-first booking UX with local search optimization and automated guest retention loops. [EDIT]", // EDIT:
      },
    ],
  },
  {
    slug: "healthcare-life-sciences",
    name: "Healthcare & Life Sciences",
    column: 2,
    shortDescription:
      "Compliant patient portals, appointment orchestration, and diagnostic workflows.", // EDIT:
    heroIntro:
      "We design dependable digital patient journeys, clinical coordination portals, and privacy-conscious automation for healthcare and life sciences organizations.", // EDIT:
    overview:
      "Healthcare providers, clinics, and diagnostic networks require reliability, clear information architecture, and strict data governance. TSE builds intuitive patient and practitioner portals alongside automated scheduling and record workflows.", // EDIT:
    challenges: [
      {
        title: "High Patient Drop-Off During Booking", // EDIT:
        description:
          "Complex scheduling forms and opaque clinic availability cause prospective patients to abandon appointments.", // EDIT:
      },
      {
        title: "Siloed Diagnostic & Intake Records", // EDIT:
        description:
          "Front-desk staff manually re-enter patient intake forms across scheduling, billing, and lab platforms.", // EDIT:
      },
      {
        title: "Trust & Accessibility Gaps Online", // EDIT:
        description:
          "Outdated websites fail accessibility standards and weaken institutional credibility.", // EDIT:
      },
      {
        title: "Manual Follow-Up & Recall Processes", // EDIT:
        description:
          "Missed post-consultation reminders reduce care continuity and clinic utilization.", // EDIT:
      },
    ],
    relevantSolutions: [
      "technology-product-solutions",
      "ai-automation-digital-operations",
      "business-strategy-transformation",
    ],
    faqs: [
      {
        question: "How do you approach data security and privacy in healthcare projects?", // EDIT:
        answer:
          "We implement role-based access control, encrypted transport and storage, minimal data retention, and audit logging aligned with regulatory expectations. [EDIT]", // EDIT:
      },
      {
        question: "Can you build multi-clinic appointment and teleconsultation portals?", // EDIT:
        answer:
          "Yes, we architect unified scheduling, patient onboarding, and practitioner dashboard workflows tailored to your care model. [EDIT]", // EDIT:
      },
    ],
  },
  {
    slug: "professional-services",
    name: "Professional Services",
    column: 2,
    shortDescription:
      "Client portals, knowledge automation, and authoritative digital positioning.", // EDIT:
    heroIntro:
      "We help advisory firms, legal practices, financial consultancies, and agencies elevate market authority and automate client delivery workflows.", // EDIT:
    overview:
      "Professional services firms grow on trust, responsiveness, and margin per partner hour. TSE creates authoritative digital presences, secure client document portals, and automated onboarding and billing pipelines.", // EDIT:
    challenges: [
      {
        title: "Digital Presence Beneath Firm Caliber", // EDIT:
        description:
          "Website positioning fails to reflect the sophistication of senior partners and marquee engagements.", // EDIT:
      },
      {
        title: "Email-Bound Client Onboarding", // EDIT:
        description:
          "Chasing engagement letters, KYC documents, and retainers over email slows kickoff and frustrates clients.", // EDIT:
      },
      {
        title: "Trapped Institutional Knowledge", // EDIT:
        description:
          "Precedents, proposals, and research sit buried in nested folders instead of searchable internal systems.", // EDIT:
      },
      {
        title: "Unconnected Time, CRM & Invoicing", // EDIT:
        description:
          "Partner time tracking, matter management, and finance reconciliation require manual monthly effort.", // EDIT:
      },
    ],
    relevantSolutions: [
      "business-strategy-transformation",
      "brand-marketing-growth",
      "ai-automation-digital-operations",
    ],
    faqs: [
      {
        question: "Can you build a branded client portal for document exchange and milestones?", // EDIT:
        answer:
          "Yes. We develop clean, permissioned client portals where deliverables, approvals, and invoices live in one place. [EDIT]", // EDIT:
      },
      {
        question: "How can AI safely assist a consultancy or legal practice?", // EDIT:
        answer:
          "Through private, citation-grounded internal search across your own precedents and templates with zero public model training on client data. [EDIT]", // EDIT:
      },
    ],
  },
];

export function getIndustryBySlug(slug: string): IndustryItem | undefined {
  return industries.find((i) => i.slug === slug);
}
