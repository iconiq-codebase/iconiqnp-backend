import { z } from "zod";

const actions = z.array(z.enum(["view", "create", "edit", "delete"])).optional();

const permissions = z.object({
  careers: actions,
  teams: actions,
  blogs: actions,
  projects: actions,
  inquiries: actions,
  reviews: actions,
  partners: actions,
  popups: actions,
  services: actions,
});

const name = z.string().trim().min(1).max(100);
const email = z.string().trim().email().max(255);
const password = z
  .string()
  .min(8, "Use at least 8 characters")
  .max(72, "Use at most 72 characters")
  .regex(/[A-Z]/, "Add an uppercase letter")
  .regex(/[a-z]/, "Add a lowercase letter")
  .regex(/[0-9]/, "Add a number")
  .regex(/[^A-Za-z0-9]/, "Add a symbol");

export const createUserSchema = z.object({
  name,
  email,
  password,
  permissions,
});

export const updateUserSchema = z.object({
  name,
  email,
  password: password.optional(),
  permissions,
});