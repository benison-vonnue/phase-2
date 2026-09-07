import z from "zod";

export const authLoginBodySchema = z.object({
  email: z.email(),
  password: z.string(),
});
