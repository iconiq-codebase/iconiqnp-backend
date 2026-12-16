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

const optionalEmail = z
  .union([z.string().trim().toLowerCase().email().max(255), z.literal(""), z.null()])
  .optional()
  .transform((value) => value || null);

export const teamSchema = z.object({
  name: z.string().trim().min(1).max(100),
  position: z.string().trim().min(1).max(100),
  email: optionalEmail,
  description: z
    .string()
    .trim()
    .max(2000)
    .nullish()
    .transform((value) => value || null),
  image_url: optionalUrl,
  image_public_id: z
    .string()
    .trim()
    .max(255)
    .nullish()
    .transform((value) => value || null),
  facebook_url: optionalUrl,
  instagram_url: optionalUrl,
  linkedin_url: optionalUrl,
  twitter_url: optionalUrl,
  display_order: z.coerce.number().int().min(0).default(0),
});

export const groupPhotoSchema = z.object({
  image_url: httpUrl,
  image_public_id: z.string().trim().min(1).max(255),
});