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

const optionalText = (max) =>
  z
    .string()
    .trim()
    .max(max)
    .nullish()
    .transform((value) => value || null);

const text = (max) => z.string().trim().min(1).max(max);

const card = z.object({
  title: text(150),
  text: text(1000),
});

const plan = z.object({
  name: text(100),
  price: text(100),
  description: text(300),
  features: z.array(text(200)).max(12).default([]),
  highlighted: z.boolean().default(false),
});

const faq = z.object({
  question: text(300),
  answer: text(2000),
});

export const serviceSchema = z.object({
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .min(1)
    .max(120)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens"),
  title: text(150),
  category: z.enum(["build", "grow", "create"]),
  short_description: text(500),
  chips: z.array(text(40)).max(3).default([]),
  footer_line: optionalText(255),
  icon_key: optionalText(50),
  icon_url: optionalUrl,
  icon_public_id: optionalText(255),
  image_url: optionalUrl,
  image_public_id: optionalText(255),
  hero_image_url: optionalUrl,
  hero_image_public_id: optionalText(255),
  hero: z.object({
    heading: text(200),
    text: text(1000),
  }),
  overview: z.array(card).max(6).default([]),
  problems: z.array(card).max(8).default([]),
  features: z.array(card).max(12).default([]),
  tools: z.array(text(80)).max(20).default([]),
  plans: z.array(plan).max(4).default([]),
  industries: z.array(text(80)).max(12).default([]),
  faqs: z.array(faq).max(12).default([]),
  display_order: z.coerce.number().int().min(0).default(0),
});