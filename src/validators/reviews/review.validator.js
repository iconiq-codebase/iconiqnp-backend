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

export const reviewSchema = z.object({
  client_name: z.string().trim().min(1).max(100),
  client_role: optionalText(150),
  review_text: z.string().trim().min(1).max(2000),
  rating: z.coerce.number().int().min(1).max(5).default(5),
  image_url: optionalUrl,
  image_public_id: optionalText(255),
  display_order: z.coerce.number().int().min(0).default(0),
  status: z.enum(["draft", "published"]).default("draft"),
});

export const publicReviewSchema = reviewSchema.pick({
  client_name: true,
  client_role: true,
  review_text: true,
  rating: true,
});

export const reviewStatusSchema = z.object({
  status: z.enum(["draft", "published"]),
});