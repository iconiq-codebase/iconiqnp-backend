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

const visibility = z.boolean().default(true);

export const teamSchema = z.object({
  name: z.string().trim().min(1).max(100),
  position: z.string().trim().min(1).max(100),
  email: optionalEmail,
  show_email: visibility,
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
  show_facebook: visibility,
  instagram_url: optionalUrl,
  show_instagram: visibility,
  linkedin_url: optionalUrl,
  show_linkedin: visibility,
  twitter_url: optionalUrl,
  show_twitter: visibility,
  display_order: z.coerce.number().int().min(0).default(0),
});

export const groupPhotoSchema = z.object({
  image_url: httpUrl,
  image_public_id: z.string().trim().min(1).max(255),
});