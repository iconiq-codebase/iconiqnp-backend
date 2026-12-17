import { z } from "zod";

const optionalJobId = z.preprocess(
  (value) => (value === "" || value === undefined ? null : value),
  z.coerce.number().int().min(1).nullable()
);

export const applicationSchema = z.object({
  job_id: optionalJobId,
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().toLowerCase().email().max(255),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9\s\-()]{7,20}$/, "Enter a valid phone number"),
  cover_letter: z.string().trim().max(5000).default(""),
});

export const applicationStatusSchema = z.object({
  status: z.enum(["new", "reviewed", "shortlisted", "rejected", "hired"]),
});