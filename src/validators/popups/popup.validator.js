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

function isRealDate(value) {
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

const optionalDate = z.preprocess(
  (value) => (value === "" || value === undefined ? null : value),
  z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Enter a valid date")
    .refine(isRealDate, "Enter a valid date")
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
    start_date: optionalDate,
    end_date: optionalDate,
    slides: z.array(slideSchema).max(3, "A popup can have at most 3 slides"),
  })
  .superRefine((data, ctx) => {
    if (data.slides.length > 0) {
      if (!data.start_date) {
        ctx.addIssue({
          code: "custom",
          path: ["start_date"],
          message: "Choose a start date",
        });
      }
      if (!data.end_date) {
        ctx.addIssue({
          code: "custom",
          path: ["end_date"],
          message: "Choose an end date",
        });
      }
    }

    if (data.start_date && data.end_date && data.end_date < data.start_date) {
      ctx.addIssue({
        code: "custom",
        path: ["end_date"],
        message: "End date can't be before the start date",
      });
    }
  });