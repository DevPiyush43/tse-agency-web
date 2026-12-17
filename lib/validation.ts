import { z } from "zod";
import { solutions } from "@/content/solutions";
import { industries } from "@/content/industries";

export const serviceOptions = [
  ...solutions.map((s) => s.name),
  "Not sure yet",
] as const;

export const industryOptions = [
  ...industries.map((i) => i.name),
  "Other / Cross-Industry",
] as const;

export const enquirySchema = z.object({
  submissionType: z
    .enum(["enquiry", "blueprint", "diagnostic"])
    .optional()
    .default("enquiry"),
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Name is too long."),
  workEmail: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(180, "Email address is too long."),
  phone: z
    .string()
    .trim()
    .max(40, "Phone number is too long.")
    .optional()
    .or(z.literal("")),
  company: z
    .string()
    .trim()
    .max(140, "Company name is too long.")
    .optional()
    .or(z.literal("")),
  serviceOfInterest: z
    .string()
    .trim()
    .min(1, "Please select a service of interest."),
  industry: z.string().trim().optional().or(z.literal("")),
  budgetRange: z.string().trim().optional().or(z.literal("")),
  preferredTimeline: z.string().trim().optional().or(z.literal("")),
  preferredContactMethod: z.string().trim().optional().or(z.literal("")),
  projectDetails: z
    .string()
    .trim()
    .min(10, "Please share a brief summary (at least 10 characters).")
    .max(6000, "Details must be under 6,000 characters."),
  source: z.string().trim().max(200).optional().or(z.literal("")),
  extraSummaryRows: z
    .array(z.tuple([z.string().max(120), z.string().max(2000)]))
    .optional(),
  // Honeypot field - must remain empty
  website: z.string().max(200).optional().or(z.literal("")),
});

export type EnquiryFormData = z.infer<typeof enquirySchema>;
export type EnquiryFormInput = z.input<typeof enquirySchema>;
