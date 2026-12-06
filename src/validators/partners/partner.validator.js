import { z } from "zod";

const optionalUrl = z
  .union([
    z
      .string()
      .trim()
      .max(500)
      .url()
      .refine((value) => /^https?:\/\//i.test(value), "Must start with http:// or https://"),
    z.literal(""),
    z.null(),
  ])
  .optional()
  .transform((value) => value || null);

const optionalText = (max) =>
  z
    .string()
    .trim()
    .max(max)
    .nullish()
    .transform((value) => value || null);

export const partnerSchema = z.object({
  name: z.string().trim().min(1).max(150),
  logo_url: optionalUrl,
  logo_public_id: optionalText(255),
  website_url: optionalUrl,
  display_order: z.coerce.number().int().min(0).default(0),
  status: z.enum(["draft", "published"]).default("published"),
});

export const partnerStatusSchema = z.object({
  status: z.enum(["draft", "published"]),
});