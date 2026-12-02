import * as z from "zod";

export const registerUserSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email("Invalid email address")),

  fullName: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters")
    .max(50, "Full name must be at most 50 characters"),

  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(64, "Password must be at most 64 characters"),
});

export const loginUserSchema = z.object({
  email: z.string().trim().toLowerCase().min(1, "Email is required"),
  password: z.string().min(1, "Password is required"),
});

export type registerUserSchema = z.infer<typeof registerUserSchema>;
export type loginUserSchema = z.infer<typeof loginUserSchema>;
