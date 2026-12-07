import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db, ensureDatabaseInitialized } from "@/db";
import {
  enquiries,
  leads,
  businessDivisions,
  analyticsEvents,
} from "@/db/schema";
import {
  baseEnquirySchema,
  validateDivisionSpecificDetails,
} from "@/lib/validators/enquiry";
import { checkRateLimit } from "@/lib/rate-limit";

const TYPE_TO_DIVISION_SLUG: Record<string, string> = {
  AUTOMOBILE: "automobile",
  CONSULTANCY: "consultancy",
  SOLAR: "solar-energy",
  IMPORT_EXPORT: "import-export",
  GENERAL: "general",
};

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "127.0.0.1";
    const rl = checkRateLimit(`enquiry:${ip}`, 10, 15 * 60_000);
    if (!rl.allowed) {
      return NextResponse.json(
        {
          error: `Too many enquiry submissions from this connection. Please retry in ${rl.retryAfterSeconds} seconds.`,
        },
        { status: 429 }
      );
    }

    const rawBody = await request.json().catch(() => null);
    if (!rawBody || typeof rawBody !== "object") {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    // Silent bot honeypot check
    if (typeof rawBody.honeypot === "string" && rawBody.honeypot.length > 0) {
      return NextResponse.json(
        { error: "Submission rejected by automated spam filter." },
        { status: 400 }
      );
    }

    const parsed = baseEnquirySchema.safeParse(rawBody);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path.join(".");
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      return NextResponse.json(
        {
          error: "Please correct the highlighted fields and resubmit.",
          fieldErrors,
        },
        { status: 422 }
      );
    }

    const data = parsed.data;
    const detailErrors = validateDivisionSpecificDetails(
      data.enquiryType,
      data.details || {}
    );
    if (Object.keys(detailErrors).length > 0) {
      return NextResponse.json(
        {
          error: "Please complete the required division-specific details.",
          fieldErrors: detailErrors,
        },
        { status: 422 }
      );
    }

    await ensureDatabaseInitialized();

    const divisionSlug = TYPE_TO_DIVISION_SLUG[data.enquiryType] || "general";
    let divisionId: string | null = null;
    if (divisionSlug !== "general") {
      const [divRow] = await db
        .select({ id: businessDivisions.id })
        .from(businessDivisions)
        .where(eq(businessDivisions.slug, divisionSlug))
        .limit(1);
      divisionId = divRow?.id ?? null;
    }

    const now = new Date();
    const year = now.getUTCFullYear();
    const randSuffix = crypto.randomBytes(3).toString("hex").toUpperCase();
    const referenceCode = `EL-${year}-${randSuffix}`;
    const enquiryId = crypto.randomUUID();
    const nowIso = now.toISOString();

    // Optional external email webhook dispatch (only if genuinely configured)
    let emailDeliveryStatus: "NOT_CONFIGURED" | "SENT" | "FAILED" =
      "NOT_CONFIGURED";
    const emailWebhookUrl = process.env.EMAIL_WEBHOOK_URL?.trim();
    const emailApiKey = process.env.EMAIL_API_KEY?.trim();

    if (emailWebhookUrl && emailWebhookUrl.startsWith("https://")) {
      try {
        const resp = await fetch(emailWebhookUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(emailApiKey ? { Authorization: `Bearer ${emailApiKey}` } : {}),
          },
          body: JSON.stringify({
            referenceCode,
            enquiryType: data.enquiryType,
            fullName: data.fullName,
            email: data.email,
            phone: data.phone,
            country: data.country,
            subject: data.subject,
            message: data.message,
            details: data.details,
          }),
        });
        emailDeliveryStatus = resp.ok ? "SENT" : "FAILED";
      } catch {
        emailDeliveryStatus = "FAILED";
      }
    }

    await db.insert(enquiries).values({
      id: enquiryId,
      referenceCode,
      enquiryType: data.enquiryType,
      divisionId,
      fullName: data.fullName,
      companyName: data.companyName || null,
      email: data.email.toLowerCase(),
      phone: data.phone,
      country: data.country,
      subject: data.subject,
      message: data.message,
      payloadJson: JSON.stringify(data.details || {}),
      status: "NEW",
      emailDeliveryStatus,
      createdAt: nowIso,
    });

    // Also register inside Customer Leads CRM table for pipeline tracking
    await db.insert(leads).values({
      id: crypto.randomUUID(),
      enquiryId,
      assignedUserId: null,
      contactName: data.fullName,
      organization: data.companyName || null,
      email: data.email.toLowerCase(),
      phone: data.phone,
      country: data.country,
      divisionSlug,
      stage: "NEW_LEAD",
      priority:
        data.enquiryType === "GENERAL" ? "MEDIUM" : "HIGH",
      notes: `Auto-created from enquiry ${referenceCode}: ${data.subject}`,
      nextFollowUpAt: null,
      createdAt: nowIso,
      updatedAt: nowIso,
    });

    // Record analytics conversion event
    await db.insert(analyticsEvents).values({
      id: crypto.randomUUID(),
      eventType: "ENQUIRY_SUBMITTED",
      path: `/enquiry/${divisionSlug}`,
      divisionSlug,
      referrerDomain: null,
      deviceType: "desktop",
      createdAt: nowIso,
    });

    return NextResponse.json(
      {
        success: true,
        referenceCode,
        storedInDatabase: true,
        emailDeliveryStatus,
        createdAt: nowIso,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Enquiry submission error:", err);
    return NextResponse.json(
      {
        error:
          "An unexpected server error occurred while recording your enquiry. No record was saved. Please try again.",
      },
      { status: 500 }
    );
  }
}
