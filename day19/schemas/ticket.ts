import z from "zod";

export const createTicketSchema = z.object({
  title: z.string().trim().min(3).max(120),
  description: z.string().trim().min(10).max(5000),
  priority: z.enum(["low", "medium", "high"]),
  category_id: z.number(),
});
