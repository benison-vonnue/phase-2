import z from "zod";

export const projectUrlParamSchema = z.object({
  id: z.string(),
});
