import { z } from "zod";

const optionalText = (max) =>
  z
    .string()
    .trim()
    .max(max)
    .nullish()
    .transform((value) => value || null);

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

const optionalEmail = z
  .union([z.string().trim().max(150).email(), z.literal(""), z.null()])
  .optional()
  .transform((value) => value || null);

const optionalMapUrl = z
  .union([
    z
      .string()
      .trim()
      .max(2000)
      .url()
      .startsWith("https://www.google.com/maps/embed", "Paste the Google Maps embed URL"),
    z.literal(""),
    z.null(),
  ])
  .optional()
  .transform((value) => value || null);

const phoneList = z
  .array(z.string().trim().max(50))
  .max(4, "You can add up to 4 numbers")
  .default([])
  .transform((list) => list.filter(Boolean));

export const settingsSchema = z.object({
  site_name: optionalText(150),
  logo_url: optionalUrl,
  logo_public_id: optionalText(255),
  footer_text: optionalText(500),
  phones: phoneList,
  email: optionalEmail,
  address: optionalText(255),
  map_url: optionalMapUrl,
  facebook_url: optionalUrl,
  instagram_url: optionalUrl,
  linkedin_url: optionalUrl,
  tiktok_url: optionalUrl,
  whatsapp: optionalText(50),
});