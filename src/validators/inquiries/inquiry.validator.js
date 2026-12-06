import { z } from "zod"

export const inquirySchema = z.object({
    name : z.string().trim().min(1).max(100),
    email : z.string().trim().toLowerCase().email().max(255),
    message: z.string().trim().min(1).max(5000),
})

export const inquiryStatusSchema = z.object({
    status: z.enum(["new","read","replied"]),
})