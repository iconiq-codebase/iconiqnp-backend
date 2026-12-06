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

export const blogSchema = z.object({
  title: z.string().trim().min(1).max(255),
  excerpt: optionalText(500),
  content: z.string().trim().min(1),
  featured_image_url: optionalUrl,
  featured_image_public_id: optionalText(255),
  category_id: z
    .union([z.null(), z.coerce.number().int().min(1)])
    .optional()
    .transform((value) => value ?? null),
  author_name: z.string().trim().min(1).max(100),
  tag_ids: z
    .array(z.coerce.number().int().min(1))
    .max(20)
    .default([])
    .transform((ids) => [...new Set(ids)]),
  status: z.enum(["draft", "published"]).default("draft"),
});

export const blogStatusSchema = z.object({
  status: z.enum(["draft", "published"]),
});