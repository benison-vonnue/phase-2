import { z } from "zod";

export const issueSchema = z
  .object({
    title: z.string().min(8),
    priority: z.enum(["low", "medium", "high"]),
    tags: z.array(z.string().min(3)),
    status: z.enum(["open", "resolved"]),
    dueDate: z.coerce.date(),
  })
  .refine((data) => new Date(Date.now()) < data.dueDate, {
    error: "error: invalid due date",
    path: ["dueDate"],
  });
