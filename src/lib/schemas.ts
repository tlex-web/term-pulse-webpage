import { z } from "zod";
import { FORM_CONFIG } from "./constants";

export const signupSchema = z.object({
  email: z
    .string()
    .min(1, FORM_CONFIG.messages.emailRequired)
    .email(FORM_CONFIG.messages.emailInvalid),
  platform: z.string().optional(),
  interest: z.string().optional(),
});

export type SignupFormData = z.infer<typeof signupSchema>;
