import { z } from "zod";

const email = z.string().trim().email("Enter a valid email address.");
const password = z.string().min(8, "Use at least 8 characters.");

export const registerSchema = z
  .object({
    name: z.string().trim().min(1, "Enter your name."),
    email,
    password,
    confirmPassword: z.string().min(1, "Confirm your password."),
  })
  .refine((value) => value.password === value.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match.",
  });

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Enter your password."),
});
export const resetSchema = z.object({ email });

export const profileSchema = z.object({
  displayName: z.string().trim().min(1, "Enter your display name."),
  timeZone: z.string().trim().min(1, "Enter a time zone."),
  locale: z.string().trim().min(1, "Enter a locale."),
  theme: z.enum(["system", "light", "dark"]),
  emailNotificationsEnabled: z.boolean(),
  pushNotificationsEnabled: z.boolean(),
});

export const provisionUserSchema = z.object({
  displayName: z.string().trim().min(1, "Enter a display name.").max(100),
  email: email.max(320),
  password: z.string()
    .min(12, "Use at least 12 characters.")
    .max(128, "Password must be 128 characters or fewer."),
  statusCode: z.number({ error: "Enter the status code defined for your environment." })
    .int("Enter a whole-number status code."),
  primaryRole: z.enum(["SUPER_ADMIN", "ADMIN", "DEVELOPER", "END_USER"]),
  additionalRoles: z.array(z.enum(["SUPER_ADMIN", "ADMIN", "DEVELOPER", "END_USER"])),
});

export type RegisterValues = z.infer<typeof registerSchema>;
export type LoginValues = z.infer<typeof loginSchema>;
export type ResetValues = z.infer<typeof resetSchema>;
export type ProfileValues = z.infer<typeof profileSchema>;
export type ProvisionUserValues = z.infer<typeof provisionUserSchema>;
