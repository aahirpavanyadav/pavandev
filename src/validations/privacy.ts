import { z } from "zod";

export const consentRecordSchema = z.object({
  purpose: z.enum([
    "account_essential",
    "contact_inquiry",
    "privacy_policy_ack",
  ]),
  granted: z.boolean(),
  source: z
    .enum(["register", "contact", "account_privacy", "oauth"])
    .default("account_privacy"),
});

export type ConsentRecordInput = z.infer<typeof consentRecordSchema>;

export const privacyRequestSchema = z.object({
  requestType: z.enum(["access", "correction", "erasure", "grievance"]),
  details: z
    .string()
    .trim()
    .min(10, "Please provide at least 10 characters describing your request.")
    .max(2000, "Details must be 2000 characters or fewer."),
});

export type PrivacyRequestInput = z.infer<typeof privacyRequestSchema>;
