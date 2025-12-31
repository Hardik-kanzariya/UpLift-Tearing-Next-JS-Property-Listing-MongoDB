import { z } from "zod";

/* ================= ERROR MESSAGES ================= */
export const AuthErrorMessages = {
  EMAIL_REQUIRED: "Email is required",
  EMAIL_INVALID: "Invalid email address",

  PASSWORD_REQUIRED: "Password is required",
  PASSWORD_SHORT: "Password must be at least 8 characters",
  PASSWORD_LONG: "Password cannot exceed 50 characters",

  CONFIRM_REQUIRED: "Confirm password is required",
  CONFIRM_SHORT: "Confirm password must be at least 8 characters",
  CONFIRM_LONG: "Confirm password cannot exceed 50 characters",
  PASSWORD_MISMATCH: "Passwords do not match",

  NAME_REQUIRED: "Full name is required",
  ROLE_REQUIRED: "Role is required",
};

/* ================= BASIC FIELD SCHEMAS ================= */
const EmailSchema = z
  .string()
  .min(1, AuthErrorMessages.EMAIL_REQUIRED)
  .email(AuthErrorMessages.EMAIL_INVALID);

const PasswordSchema = z
  .string()
  .min(8, AuthErrorMessages.PASSWORD_SHORT)
  .max(50, AuthErrorMessages.PASSWORD_LONG);

const ConfirmPasswordSchema = z
  .string()
  .min(8, AuthErrorMessages.CONFIRM_SHORT)
  .max(50, AuthErrorMessages.CONFIRM_LONG);

const NameSchema = z
  .string()
  .min(1, AuthErrorMessages.NAME_REQUIRED);

/* ================= LOGIN ================= */
export const LoginSchema = z.object({
  email: EmailSchema,
  password: PasswordSchema,
});

export type LoginType = z.infer<typeof LoginSchema>;

/* ================= SIGNUP ================= */
export const SignupSchema = z
  .object({
    username: NameSchema,
    email: EmailSchema,
    password: PasswordSchema,
    confirmPassword: ConfirmPasswordSchema,
    role: z.string().min(1, AuthErrorMessages.ROLE_REQUIRED),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: AuthErrorMessages.PASSWORD_MISMATCH,
    path: ["confirmPassword"],
  });

export type SignupType = z.infer<typeof SignupSchema>;


