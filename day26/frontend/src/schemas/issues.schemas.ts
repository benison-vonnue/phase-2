import { z } from "zod";

export const issueSchema = z
  .object({
    id: z.uuid(),
    title: z.string().min(8),
    priority: z.enum(["low", "medium", "high"]),
    createdBy: z.string().min(5),
    tags: z.array(z.string().min(3)),
    status: z.enum(["open", "completed"]),
    dueDate: z.coerce.date(),
    time: z.coerce.date(),
  })
  .refine((data) => data.time < data.dueDate, {
    error: "error: invalid due date",
    path: ["dueDate"],
  });
