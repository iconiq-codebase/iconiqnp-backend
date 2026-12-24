import { z } from "zod";

export const inquirySchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().toLowerCase().email().max(255),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9\s-]{7,20}$/, "Enter a valid phone number"),
  service: z.string().trim().min(1).max(150),
  message: z.string().trim().min(1).max(5000),
});

export const inquiryStatusSchema = z.object({
  status: z.enum(["new", "read", "replied"]),
});