import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { enquirySchema } from "@/lib/validation";
import { siteConfig } from "@/content/site";

// Basic in-memory sliding-window rate limiter (per server instance)
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 8;
const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = requestLog.get(ip) ?? [];
  const recent = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestLog.set(ip, recent);
    return true;
  }

  recent.push(now);
  requestLog.set(ip, recent);

  if (requestLog.size > 1000) {
    for (const [key, times] of requestLog.entries()) {
      if (times.every((t) => now - t >= RATE_LIMIT_WINDOW_MS)) {
        requestLog.delete(key);
      }
    }
  }

  return false;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: NextRequest) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for");
    const ip =
      forwardedFor?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          error:
            "Too many submissions recently. Please wait a few minutes before trying again.",
        },
        { status: 429 }
      );
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const parsed = enquirySchema.safeParse(body);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "");
        if (key && !fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      return NextResponse.json(
        { error: "Please review the highlighted fields.", fieldErrors },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Honeypot check: silently accept spam bots without sending email
    if (data.website && data.website.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail =
      process.env.CONTACT_TO_EMAIL || siteConfig.contact.inboxTarget;
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL || "TSE Agency <onboarding@resend.dev>";

    if (
      !apiKey ||
      apiKey === "re_your_api_key_here" ||
      !toEmail ||
      toEmail.includes("[YOUR_EMAIL")
    ) {
      return NextResponse.json(
        {
          error:
            "Email delivery is not configured yet. Please set RESEND_API_KEY and CONTACT_TO_EMAIL in your environment variables.",
        },
        { status: 503 }
      );
    }

    const budgetLabel = data.budgetRange || "Not specified";
    const sourcePage = data.source || "Direct / Website";

    const subject =
      data.submissionType === "diagnostic"
        ? `Business Health Diagnostic – ${data.serviceOfInterest} – ${data.fullName}`
        : `New Project Enquiry – ${data.serviceOfInterest} – ${data.fullName} – ${budgetLabel}`;

    const rows: Array<[string, string]> = [
      ["Submission Type", data.submissionType.toUpperCase()],
      ["Full Name", data.fullName],
      ["Work Email", data.workEmail],
      ["Phone", data.phone || "Not provided"],
      ["Company", data.company || "Not provided"],
      ["Service of Interest", data.serviceOfInterest],
      ["Industry", data.industry || "Not specified"],
      ["Estimated Budget (INR)", budgetLabel],
      ["Preferred Timeline", data.preferredTimeline || "Not specified"],
      ["Preferred Contact Method", data.preferredContactMethod || "Email"],
      ["Submitted From", sourcePage],
      ["Project / Assessment Details", data.projectDetails],
    ];

    if (data.extraSummaryRows && data.extraSummaryRows.length > 0) {
      for (const [label, val] of data.extraSummaryRows) {
        rows.push([label, val]);
      }
    }

    const htmlRows = rows
      .map(
        ([label, val]) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #EAE0D5;font-weight:600;color:#7A0F14;width:200px;vertical-align:top;font-size:13px;">
            ${escapeHtml(label)}
          </td>
          <td style="padding:10px 14px;border-bottom:1px solid #EAE0D5;color:#2A2020;font-size:14px;white-space:pre-wrap;">
            ${escapeHtml(val)}
          </td>
        </tr>`
      )
      .join("");

    const html = `
      <div style="background:#FFFAF5;padding:24px;font-family:Georgia,serif;color:#2A2020;">
        <div style="max-width:680px;margin:0 auto;background:#FFFDF9;border:1px solid #E6DCD1;border-radius:12px;overflow:hidden;">
          <div style="background:#7A0F14;padding:18px 24px;color:#FFFAF5;">
            <p style="margin:0;font-family:monospace;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;">
              TSE AGENCY – MUMBAI, INDIA · STRATEGIC OPERATIONS DESK
            </p>
            <h1 style="margin:6px 0 0;font-size:22px;font-weight:600;">
              ${escapeHtml(subject)}
            </h1>
          </div>
          <div style="padding:20px 24px;font-family:system-ui,-apple-system,sans-serif;">
            <table style="width:100%;border-collapse:collapse;">
              ${htmlRows}
            </table>
            <p style="margin:18px 0 0;font-size:12px;color:#6B5F5F;">
              Direct contact desk: ${escapeHtml(siteConfig.contact.email)} · ${escapeHtml(siteConfig.contact.phonePrimary)} · ${escapeHtml(siteConfig.contact.location)}
            </p>
          </div>
        </div>
      </div>
    `;

    const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");

    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: data.workEmail,
      subject,
      html,
      text,
    });

    if (error) {
      console.error("Resend email delivery error:", error);
      return NextResponse.json(
        {
          error:
            "Unable to deliver your submission at the moment. Please try again shortly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact API unexpected error:", err);
    return NextResponse.json(
      { error: "An unexpected error occurred while processing your request." },
      { status: 500 }
    );
  }
}
