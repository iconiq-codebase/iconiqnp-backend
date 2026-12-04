import { z } from "zod";

const httpUrl = z
  .string()
  .trim()
  .max(500)
  .url()
  .refine((value) => /^https?:\/\//i.test(value), "Must start with http:// or https://");

const optionalUrl = z
  .union([httpUrl, z.literal(""), z.null()])
  .optional()
  .transform((value) => value || null);

const optionalYear = z.preprocess(
  (value) => (value === "" || value === undefined ? null : value),
  z.coerce.number().int().min(1990).max(2100).nullable()
);

export const projectSchema = z.object({
  title: z.string().trim().min(1).max(255),
  category: z.string().trim().min(1).max(100),
  description: z.string().trim().min(1).max(5000),
  image_url: optionalUrl,
  image_public_id: z
    .string()
    .trim()
    .max(255)
    .nullish()
    .transform((value) => value || null),
  project_url: optionalUrl,
  year: optionalYear,
  is_featured: z.boolean().default(false),
  display_order: z.coerce.number().int().min(0).default(0),
  status: z.enum(["draft", "published"]).default("draft"),
});

export const statusSchema = z.object({
  status: z.enum(["draft", "published"]),
});