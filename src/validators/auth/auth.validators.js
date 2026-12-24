import {z} from "zod";

export const loginSchema = z.object({
    email: z.string().trim().email().max(255),
    password: z.string().min(1).max(72),
});

export const changeEmailSchema = z.object({
    email: z.string().trim().email().max(255),
    current_password: z.string().min(1).max(72),
});

export const changePasswordSchema = z.object({
    current_password: z.string().min(1).max(72),
    new_password: z.string()
        .min(8, "Password must be at least 8 characters")
        .max(72)
        .regex(/[a-z]/, "Add a lowercase letter")
        .regex(/[A-Z]/, "Add an uppercase letter")
        .regex(/[0-9]/, "Add a number")
        .regex(/[^A-Za-z0-9]/, "Add a symbol"),
});