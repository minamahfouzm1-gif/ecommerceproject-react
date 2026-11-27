import * as zod from "zod";
import { z } from "zod";

export const mySchema = zod
  .object({
    name: zod.string().trim().min(3, "Name must be at least 3 characters"),

    email: zod.string().trim().email("Invalid email address"),

    password: zod
      .string()
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s])\S{8,16}$/,
        "Password must contain uppercase, lowercase, number, and special character (8-16 characters)",
      ),

    rePassword: zod.string().min(1, "Please confirm your password"),

    phone: zod
      .string()
      .trim()
      .regex(
        /^01[0125][0-9]{8}$/,
        "Invalid Egyptian phone number (e.g., 01012345678)",
      ),
    acceptTerms: zod.boolean().refine((value) => value === true, {
      error: "Terms must be accepted",
    }),
  })
  .refine((data) => data.password === data.rePassword, {
    error: "Passwords don't match",
    path: ["rePassword"],
  });

export type mySchemaType = zod.infer<typeof mySchema>;

export const loginSchema = zod.object({
  email: zod.string().trim().email("Invalid email address"),
  password: zod
    .string()
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s])\S{8,16}$/,
      "Password must contain at least one lowercase letter, one uppercase letter, one digit, and one special character",
    ),
});

export type loginType = zod.infer<typeof loginSchema>;

// أضف في آخر الملف

export const forgotPasswordSchema = zod.object({
  email: zod.string().trim().email("Invalid email address"),
});
export type ForgotPasswordType = zod.infer<typeof forgotPasswordSchema>;

export const verifyResetCodeSchema = zod.object({
  resetCode: zod
    .string()
    .trim()
    .min(6, "Reset code must be 6 digits")
    .max(6, "Reset code must be 6 digits"),
});
export type VerifyResetCodeType = zod.infer<typeof verifyResetCodeSchema>;

export const resetPasswordSchema = zod
  .object({
    newPassword: zod
      .string()
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s])\S{8,16}$/,
        "Password must contain uppercase, lowercase, number, and special character (8-16 characters)",
      ),
    confirmPassword: zod.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });
export type ResetPasswordType = zod.infer<typeof resetPasswordSchema>;





export const updateProfileSchema = z.object({
  name: z
    .string()
    .min(3, "Name must be at least 3 characters")
    .max(50, "Name is too long"),
  email: z.string().email("Invalid email address"),
  phone: z
    .string()
    .regex(/^01[0125][0-9]{8}$/, "Invalid Egyptian phone number"),
});

export type updateProfileSchemaType = z.infer<typeof updateProfileSchema>;

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Current password is required"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    rePassword: z.string().min(6, "Confirm password is required"),
  })
  .refine((data) => data.password === data.rePassword, {
    message: "Passwords do not match",
    path: ["rePassword"],
  });

export type changePasswordSchemaType = z.infer<typeof changePasswordSchema>;