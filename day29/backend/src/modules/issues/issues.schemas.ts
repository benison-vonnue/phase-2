import z from "zod";

export const issuesUrlParamSchema = z.object({
  id: z.string(),
});

export const issuesFilterQuerySchema = z.object({
  search: z.string().optional(),
  priority: z.enum(["low", "medium", "high"]).optional(),
  status: z.enum(["open", "resolved"]).optional(),
  sortBy: z.enum(["createdAt", "priority", "status"]).optional(),
  sortDirection: z.enum(["asc", "desc"]).default("asc"),
});

export const issueCreateBodySchema = z
  .object({
    title: z.string(),
    dueDate: z.coerce.date(),
    tags: z.array(z.string()),
    status: z.literal("open"),
    priority: z.enum(["low", "medium", "high"]),
  })
  .refine((val) => val.dueDate > new Date(Date.now()), {
    error: "invalid dueDate: due date should be any upcoming date",
  });

export const issueUpdateBodySchema = z
  .object({
    title: z.string().optional(),
    dueDate: z.coerce.date().optional(),
    tags: z.array(z.string()).optional(),
    status: z.enum(["open", "resolved"]).optional(),
    priority: z.enum(["low", "medium", "high"]).optional(),
  })
  .refine((value) => Object.keys(value).length > 0, {
    error: "At least one value should be provided",
  });
