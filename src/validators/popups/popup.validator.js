import { z } from "zod";
import { FOLDERS } from "../../config/cloudinary/cloudinaryfolders.js";

const optionalLink = z.preprocess(
  (value) => (value === "" || value === undefined ? null : value),
  z
    .string()
    .trim()
    .url("Enter a valid link")
    .max(500)
    .refine((value) => /^https?:\/\//i.test(value), "Link must start with http:// or https://")
    .nullable()
);

const slideSchema = z.object({
  image_url: z.string().trim().url().max(500).startsWith("https://", "Invalid image URL"),
  image_public_id: z
    .string()
    .trim()
    .min(1)
    .max(255)
    .startsWith(`${FOLDERS.popups}/`, "Invalid image"),
  link_url: optionalLink,
});

export const popupSchema = z
  .object({
    is_active: z.boolean(),
    slides: z.array(slideSchema).max(3, "A popup can have at most 3 slides"),
  })
  .superRefine((data, ctx) => {
    if (data.is_active && data.slides.length === 0) {
      ctx.addIssue({
        code: "custom",
        path: ["slides"],
        message: "Add at least one slide before turning the popup on",
      });
    }
  });

export const popupStatusSchema = z.object({
  is_active: z.boolean(),
});