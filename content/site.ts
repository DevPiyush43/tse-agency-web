export interface NavLinkItem {
  label: string;
  href: string;
  hasDropdown?: "solutions" | "industries";
}

export interface ProcessStage {
  step: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface ValueItem {
  title: string;
  description: string;
}

export interface TeamMemberPlaceholder {
  role: string;
  name: string;
  bio: string;
}

export const siteConfig = {
  company: {
    wordmark: "TSE",
    submark: "AGENCY",
    subtitle: "BUSINESS & TECHNOLOGY",
    fullName: "TSE Agency",
    legalName: "TSE Agency",
    tagline: "BUILD. GROW. BEYOND.",
    whatWeAre:
      "TSE Agency is a Business and Technology Consultancy & Solutions Company helping businesses across industries solve challenges, leverage technology and achieve sustainable growth.",
    positioning:
      "We combine commercial insight, modern software engineering, and disciplined workflow automation into an accountable, single-point partnership.",
    targetClients: "[SMEs / startups / enterprises – EDIT]", // EDIT: Specify primary client segment
    copyright: "© 2026 TSE Agency · Mumbai, India",
  },

  hero: {
    headlineDark: "Business challenges",
    headlineMaroon: "deserve better solutions.",
    stats: [
      { label: "BUILD", description: "Strong Foundations" },
      { label: "GROW", description: "Execution & Strategy" },
      { label: "BEYOND", description: "Continuous Evolution" },
    ],
    cardFooterLeft: "Structured Phased Delivery",
    cardFooterRight: "View 6-Stage Process →",
  },

  contact: {
    department: "TSE Strategic Operations Desk",
    email: "piyushpatil8104@gmail.com",
    inboxTarget: "piyushpatil8104@gmail.com",
    phonePrimary: "+91 97699 21792",
    phoneHref: "tel:+919769921792",
    whatsappNumber: "919769921792",
    whatsappHref: "https://wa.me/919769921792",
    location: "Mumbai, India",
    locationCoords: "19.0760° N, 72.8777° E",
    operatingRhythm: "Monday – Friday, 09:30 – 18:30 IST",
    responseTime: "1–2 business days",
    confidentialityNote:
      "All business information and technical requirements shared are safeguarded under strict commercial confidentiality.",
  },

  social: [
    { label: "LinkedIn", href: "[LinkedIn]" }, // EDIT: Replace with full https://linkedin.com/company/... URL
    { label: "Instagram", href: "[Instagram]" }, // EDIT: Replace with full https://instagram.com/... URL
    { label: "WhatsApp", href: "https://wa.me/919769921792" },
  ],

  navLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Solutions", href: "/solutions", hasDropdown: "solutions" },
    { label: "Industries", href: "/industries", hasDropdown: "industries" },
    { label: "Work", href: "/work" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavLinkItem[],

  processStages: [
    {
      step: "01",
      title: "Discover", // EDIT: Rename or keep stage title
      subtitle: "Commercial & Technical Context", // EDIT:
      description:
        "We map business objectives, stakeholder requirements, revenue mechanics, and existing technical constraints before proposing interventions.", // EDIT:
    },
    {
      step: "02",
      title: "Diagnose", // EDIT: Rename or keep stage title
      subtitle: "Root-Cause Assessment", // EDIT:
      description:
        "Structured diagnostics isolate operational bottlenecks, legacy architecture debt, and commercial leakage across workflows.", // EDIT:
    },
    {
      step: "03",
      title: "Design", // EDIT: Rename or keep stage title
      subtitle: "Architecture & Roadmap", // EDIT:
      description:
        "We translate commercial priorities into system blueprints, interface specifications, and phased execution milestones.", // EDIT:
    },
    {
      step: "04",
      title: "Deliver", // EDIT: Rename or keep stage title
      subtitle: "Disciplined Engineering & Build", // EDIT:
      description:
        "Cross-functional specialists execute software, brand systems, and operational frameworks against clear quality gates.", // EDIT:
    },
    {
      step: "05",
      title: "Deploy", // EDIT: Rename or keep stage title
      subtitle: "Production Rollout & Adoption", // EDIT:
      description:
        "Controlled releases, data migration, security verification, and team enablement ensure reliable adoption across your organization.", // EDIT:
    },
    {
      step: "06",
      title: "Develop", // EDIT: Rename or keep stage title
      subtitle: "Continuous Evolution", // EDIT:
      description:
        "Post-launch telemetry, iterative optimization, and strategic advisory sustain compounding business value over time.", // EDIT:
    },
  ] satisfies ProcessStage[],

  budgetRanges: [
    "Under ₹50,000",
    "₹50,000 – ₹2,00,000",
    "₹2,00,000 – ₹5,00,000",
    "₹5,00,000 – ₹15,00,000",
    "₹15,00,000+",
    "Not sure yet / need guidance",
  ],

  timelineOptions: ["ASAP", "1–3 months", "3–6 months", "Flexible"],

  contactMethodOptions: ["Email", "Phone", "WhatsApp"],

  about: {
    eyebrow: "OUR PRACTICE",
    title: "Accountable Strategy Meets Disciplined Engineering", // EDIT:
    intro:
      "TSE Agency was established to bridge the gap between high-level management advisory and hands-on technology delivery.", // EDIT:
    storyTitle: "Why TSE Agency Exists", // EDIT:
    storyParagraphs: [
      "Too many organizations are forced to coordinate fragmented vendors: strategy consultants who leave behind slide decks without execution capability, and software contractors who build features without commercial context.", // EDIT:
      "TSE Agency operates as a unified Business and Technology Consultancy. Every engagement pairs commercial rigor with modern software engineering and disciplined workflow automation, creating a single point of accountability from diagnosis through deployment.", // EDIT:
    ],
    values: [
      {
        title: "Commercial Accountability", // EDIT:
        description:
          "Every technical decision and operational recommendation is anchored to measurable business outcomes, margin integrity, and capital efficiency.", // EDIT:
      },
      {
        title: "Architectural Discipline", // EDIT:
        description:
          "We build maintainable, secure, and well-documented systems designed to serve your organization cleanly as complexity scales.", // EDIT:
      },
      {
        title: "Clarity Over Complexity", // EDIT:
        description:
          "We communicate directly, scope engagements transparently, and eliminate unnecessary layers between decision-makers and execution.", // EDIT:
      },
      {
        title: "Enduring Partnership", // EDIT:
        description:
          "Delivery is not the finish line. We remain invested in adoption, governance, and continuous capability evolution.", // EDIT:
      },
    ] satisfies ValueItem[],
    approachTitle: "How We Partner With Leadership Teams", // EDIT:
    approachPoints: [
      "Single-point advisory and technical ownership across strategy, product, brand, and automation.", // EDIT:
      "Fixed-scope diagnostic sprints or phased delivery retainers tailored to organizational maturity.", // EDIT:
      "Full documentation, clean handoffs, and transparent knowledge transfer to internal teams.", // EDIT:
    ],
    team: [
      {
        role: "Managing Partner – Business Strategy", // EDIT:
        name: "[Partner Name – EDIT]", // EDIT:
        bio: "Leads commercial diagnostics, operating model design, and executive transformation programs. [EDIT]", // EDIT:
      },
      {
        role: "Principal Architect – Technology & Product", // EDIT:
        name: "[Partner Name – EDIT]", // EDIT:
        bio: "Oversees full-stack system architecture, cloud infrastructure, and enterprise product engineering. [EDIT]", // EDIT:
      },
      {
        role: "Practice Lead – AI & Digital Operations", // EDIT:
        name: "[Partner Name – EDIT]", // EDIT:
        bio: "Directs workflow orchestration, ERP/CRM interoperability, and applied AI deployment. [EDIT]", // EDIT:
      },
    ] satisfies TeamMemberPlaceholder[],
  },

  footer: {
    companyLinks: [
      { label: "About TSE Agency", href: "/about" },
      { label: "Our Methodology", href: "/#process" },
      { label: "Project Blueprint Builder", href: "/blueprint" },
      { label: "Business Health Diagnostic", href: "/diagnostic" },
      { label: "Practice Capabilities", href: "/solutions" },
      { label: "Contact Consultation Desk", href: "/contact" },
    ],
  },
};
