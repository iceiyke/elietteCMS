import { z } from "zod";
import { ENQUIRY_TYPES } from "@/lib/constants";

export const baseEnquirySchema = z.object({
  enquiryType: z.enum(ENQUIRY_TYPES),
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Name is too long."),
  companyName: z
    .string()
    .trim()
    .max(140, "Company name is too long.")
    .optional()
    .or(z.literal("")),
  email: z
    .string()
    .trim()
    .email("Please enter a valid business or personal email address.")
    .max(160),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a reachable phone or WhatsApp number.")
    .max(40, "Phone number is too long."),
  country: z
    .string()
    .trim()
    .min(2, "Please specify your country.")
    .max(80),
  subject: z
    .string()
    .trim()
    .min(4, "Please provide a brief subject line.")
    .max(180),
  message: z
    .string()
    .trim()
    .min(15, "Please provide at least 15 characters describing your requirements.")
    .max(4000, "Message cannot exceed 4,000 characters."),
  consentAccepted: z.literal(true, {
    errorMap: () => ({
      message: "You must acknowledge the Privacy Policy to submit an enquiry.",
    }),
  }),
  honeypot: z.string().max(0).optional().or(z.literal("")),
  details: z.record(z.string(), z.string().max(300)).optional().default({}),
});

export type EnquiryInput = z.infer<typeof baseEnquirySchema>;

export function validateDivisionSpecificDetails(
  enquiryType: EnquiryInput["enquiryType"],
  details: Record<string, string>
): Record<string, string> {
  const errors: Record<string, string> = {};

  if (enquiryType === "AUTOMOBILE") {
    if (!details.serviceCategory?.trim()) {
      errors["details.serviceCategory"] = "Please select an automobile service category.";
    }
    if (!details.vehicleSpec?.trim()) {
      errors["details.vehicleSpec"] = "Please specify preferred make, model, or vehicle class.";
    }
    if (!details.destinationLocation?.trim()) {
      errors["details.destinationLocation"] = "Please specify destination country or delivery city/port.";
    }
  } else if (enquiryType === "CONSULTANCY") {
    if (!details.advisoryDomain?.trim()) {
      errors["details.advisoryDomain"] = "Please select the primary advisory domain.";
    }
    if (!details.industrySector?.trim()) {
      errors["details.industrySector"] = "Please specify your industry sector.";
    }
  } else if (enquiryType === "SOLAR") {
    if (!details.applicationScale?.trim()) {
      errors["details.applicationScale"] = "Please select the solar project category.";
    }
    if (!details.siteLocation?.trim()) {
      errors["details.siteLocation"] = "Please enter the installation city/state or distribution region.";
    }
  } else if (enquiryType === "IMPORT_EXPORT") {
    if (!details.tradeDirection?.trim()) {
      errors["details.tradeDirection"] = "Please select trade or procurement direction.";
    }
    if (!details.commodityCategory?.trim()) {
      errors["details.commodityCategory"] = "Please specify the merchandise or commodity category.";
    }
  }

  return errors;
}
