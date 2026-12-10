import * as z from "zod";

export const loginSchema = z.object({
  email: z.string().trim().pipe(z.email("Please enter a valid email")),
  password: z.string().min(6, "Minimum length is 6").max(128, "Maximum length is 128"),
});

export const registerSchema = loginSchema
  .extend({
    name: z.string().trim().min(1, "This field is required"),
    confirmPassword: z.string().min(6, "Minimum length is 6").max(128, "Maximum length is 128"),
  })
  .refine((value) => value.password === value.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const forgotPasswordSchema = z.object({
  email: z.string().trim().pipe(z.email("Please enter a valid email")),
});

export const resetPasswordSchema = z
  .object({
    password: z.string().min(6, "Minimum length is 6").max(128, "Maximum length is 128"),
    confirmPassword: z.string().min(6, "Minimum length is 6").max(128, "Maximum length is 128"),
  })
  .refine((value) => value.password === value.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });