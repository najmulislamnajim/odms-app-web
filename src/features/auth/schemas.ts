import { z } from "zod"

export const loginSchema = z.object({
  da_code: z.string().trim().min(1, "Enter your SAP ID"),
  password: z.string().min(1, "Enter your password"),
})
export type LoginValues = z.infer<typeof loginSchema>

export const changePasswordSchema = z
  .object({
    old_password: z.string().min(1, "Enter your current password"),
    new_password: z.string().min(8, "At least 8 characters"),
    confirm_password: z.string(),
  })
  .refine((v) => v.new_password === v.confirm_password, {
    message: "Passwords do not match",
    path: ["confirm_password"],
  })
  .refine((v) => v.new_password !== v.old_password, {
    message: "Use a password different from the current one",
    path: ["new_password"],
  })
export type ChangePasswordValues = z.infer<typeof changePasswordSchema>
