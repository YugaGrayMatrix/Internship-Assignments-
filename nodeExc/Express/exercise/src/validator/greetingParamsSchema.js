import { z } from "zod";

export const greetingParamsSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Name is required")
    // Letters only (use /^[A-Za-z]+$/ if you strictly want ASCII English letters)
    .regex(/^\p{L}+$/u, "Name must contain only letters with no numbers or spaces"),
});