import { z } from "zod";

const optionalText = (max) =>
  z
    .string()
    .trim()
    .max(max)
    .nullish()
    .transform((value) => value || null);

const optionalDate = z.preprocess(
  (value) => (value === "" || value === undefined ? null : value),
  z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Use the format YYYY-MM-DD")
    .refine((value) => !Number.isNaN(Date.parse(value)), "Invalid date")
    .nullable()
);

export const jobSchema = z.object({
  title: z.string().trim().min(1).max(255),
  level: optionalText(50),
  department: z.string().trim().min(1).max(100),
  experience: optionalText(100),
  work_mode: z.enum(["onsite", "remote", "hybrid"]),
  employment_type: z.enum(["full_time", "part_time", "internship", "contract"]),
  salary: optionalText(100),
  description: z.string().trim().min(1).max(10000),
  requirements: optionalText(10000),
  responsibilities: optionalText(10000),
  deadline: optionalDate,
  status: z.enum(["draft", "published"]).default("draft"),
  is_open: z.boolean().default(true),
});

export const jobStatusSchema = z.object({
  status: z.enum(["draft", "published"]),
});

export const jobOpenSchema = z.object({
  is_open: z.boolean(),
});