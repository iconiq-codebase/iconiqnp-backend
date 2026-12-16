import {z} from "zod";

const actions = z.array(z.enum(["view","create","edit","delete"])).optional()

const permissions = z.object({
    careers:actions,
    teams:actions,
    blogs:actions,
    projects:actions,
    inquiries:actions,
    reviews:actions,
    partners:actions,
    popups:actions,
    services:actions,
})

const name = z.string().trim().min(1).max(100)
const email = z.string().trim().email().max(255)
const password = z.string().min(8).max(72)

export const createUserSchema = z.object({
    name,
    email,
    password,
    permissions,
});

export const updateUserSchema = z.object({
    name,
    email,
    password:password.optional(),
    permissions,
});