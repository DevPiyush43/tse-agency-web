export type WorkCategory =
  | "All Categories"
  | "Case Studies"
  | "Client Projects"
  | "Technology Projects"
  | "Internal Ventures";

export interface WorkItem {
  id: string;
  title: string;
  category: Exclude<WorkCategory, "All Categories">;
  solutionSlug: string;
  client: string;
  summary: string;
  outcome?: string;
  link?: string;
}

export const workCategories: WorkCategory[] = [
  "All Categories",
  "Case Studies",
  "Client Projects",
  "Technology Projects",
  "Internal Ventures",
];

// Keep empty to display the curated empty state:
// "Selected work will be featured as deliverables are published."
// Add items here as engagements are published, and the Work grid will populate automatically.
export const workItems: WorkItem[] = [
  // EDIT: Example entry (uncomment and customize when ready to publish):
  // {
  //   id: "example-1",
  //   title: "Enterprise Dealer Portal & ERP Integration",
  //   category: "Case Studies",
  //   solutionSlug: "technology-product-solutions",
  //   client: "[Client Name]",
  //   summary: "Unified B2B ordering portal integrated with regional inventory and automated dispatch tracking.",
  //   outcome: "42% faster order turnaround",
  // },
];
