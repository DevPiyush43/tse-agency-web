import { jsPDF } from "jspdf";
import type { BlueprintEstimate } from "@/content/pricing";
import { formatINR, formatDateIN } from "@/lib/format";
import { siteConfig } from "@/content/site";

export interface BlueprintPdfPayload {
  clientName: string;
  clientEmail: string;
  company?: string;
  industry: string;
  businessSizeLabel: string;
  timelineLabel: string;
  solutions: string[];
  estimate: BlueprintEstimate;
  notes?: string;
}

export function downloadBlueprintPdf(payload: BlueprintPdfPayload) {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  let y = 52;

  // Header band
  doc.setFillColor(122, 15, 20);
  doc.rect(0, 0, pageWidth, 86, "F");

  doc.setTextColor(255, 250, 245);
  doc.setFont("times", "bold");
  doc.setFontSize(22);
  doc.text("TSE AGENCY — PROJECT BLUEPRINT", 44, 42);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.text(
    `BUSINESS & TECHNOLOGY CONSULTANCY · MUMBAI, INDIA · GENERATED ${formatDateIN(new Date())}`,
    44,
    62
  );

  y = 116;
  doc.setTextColor(42, 32, 32);

  // Client & Scope Meta
  doc.setFont("times", "bold");
  doc.setFontSize(15);
  doc.text("Client & Engagement Context", 44, y);
  y += 18;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.5);
  const metaLines = [
    `Prepared For: ${payload.clientName || "Prospective Client"}${payload.company ? ` (${payload.company})` : ""}`,
    `Contact Email: ${payload.clientEmail || "N/A"}`,
    `Industry Sector: ${payload.industry || "Cross-Industry"}`,
    `Business Scale: ${payload.businessSizeLabel}`,
    `Target Timeline: ${payload.timelineLabel}`,
  ];
  for (const line of metaLines) {
    doc.text(line, 44, y);
    y += 16;
  }

  // Indicative Estimate Box
  y += 10;
  doc.setFillColor(254, 238, 220);
  doc.setDrawColor(230, 220, 209);
  doc.roundedRect(44, y, pageWidth - 88, 72, 8, 8, "FD");

  doc.setTextColor(122, 15, 20);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text("INDICATIVE INVESTMENT RANGE (INR)", 60, y + 22);

  doc.setTextColor(42, 32, 32);
  doc.setFont("times", "bold");
  doc.setFontSize(19);
  doc.text(
    `${formatINR(payload.estimate.minInr)} - ${formatINR(payload.estimate.maxInr)}`,
    60,
    y + 44
  );

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(107, 95, 95);
  doc.text(
    `Estimated Duration: ~${payload.estimate.estimatedWeeks} weeks · Indicative estimate, final quote after discovery call.`,
    60,
    y + 60
  );

  y += 96;

  // Selected Solutions & Modules
  doc.setTextColor(42, 32, 32);
  doc.setFont("times", "bold");
  doc.setFontSize(15);
  doc.text("Selected Practices & Capability Modules", 44, y);
  y += 18;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(122, 15, 20);
  doc.text(`Divisions: ${payload.solutions.join(", ")}`, 44, y, {
    maxWidth: pageWidth - 88,
  });
  y += 20;

  doc.setFont("helvetica", "normal");
  doc.setTextColor(42, 32, 32);
  doc.setFontSize(10);
  for (const mod of payload.estimate.selectedModules) {
    if (y > 740) {
      doc.addPage();
      y = 52;
    }
    doc.text(`• ${mod.label} — ${mod.description}`, 50, y, {
      maxWidth: pageWidth - 100,
    });
    y += 16;
  }

  // 6-Stage Delivery Timeline
  y += 12;
  if (y > 680) {
    doc.addPage();
    y = 52;
  }
  doc.setFont("times", "bold");
  doc.setFontSize(15);
  doc.text("6-Stage Phased Delivery Timeline", 44, y);
  y += 18;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  for (const st of payload.estimate.stageTimeline) {
    doc.text(
      `Stage ${st.stage} (${st.title}): ~${st.weeks} week(s)`,
      50,
      y
    );
    y += 15;
  }

  // Recommended Team Roles
  y += 12;
  if (y > 700) {
    doc.addPage();
    y = 52;
  }
  doc.setFont("times", "bold");
  doc.setFontSize(15);
  doc.text("Recommended Delivery Team Roles", 44, y);
  y += 18;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text(payload.estimate.recommendedRoles.join(" · "), 50, y, {
    maxWidth: pageWidth - 100,
  });
  y += 24;

  if (payload.notes) {
    doc.setFont("times", "bold");
    doc.setFontSize(13);
    doc.text("Additional Project Context", 44, y);
    y += 16;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text(payload.notes, 44, y, { maxWidth: pageWidth - 88 });
  }

  // Footer note
  doc.setFontSize(8.5);
  doc.setTextColor(107, 95, 95);
  doc.text(
    `${siteConfig.company.fullName} · ${siteConfig.contact.email} · ${siteConfig.contact.phonePrimary} · ${siteConfig.contact.location}`,
    44,
    doc.internal.pageSize.getHeight() - 32
  );

  doc.save("TSE-Agency-Project-Blueprint.pdf");
}
