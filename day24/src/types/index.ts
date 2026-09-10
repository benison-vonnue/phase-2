import z from "zod";

export interface Leave {
  id: string;
  type: "Paid Time Off" | "Sick Leave" | "Casual Leave" | "Unpaid Leave";
  startDate: string | Date;
  endDate: string | Date;
  reason: string;
  status: "Approved" | "Pending" | "Rejected";
  submissionDate: string | Date;
}

export interface FilterState {
  status: "All" | "Approved" | "Pending" | "Rejected";
  search?: string;
}

export const createLeaveRequestSchema = z
  .object({
    id: z.string().optional().default(crypto.randomUUID()),
    type: z.enum(
      ["Paid Time Off", "Sick Leave", "Casual Leave", "Unpaid Leave"],
      { error: "Please select a leave type" },
    ),
    startDate: z.coerce
      .date({ error: "Start date is required" })
      .refine(
        (val) => val.valueOf() - new Date(Date.now()).valueOf() >= -86400000,
        {
          error: "Please enter a valid start date",
        },
      ),
    endDate: z.coerce.date({ error: "End date is required" }),
    reason: z.string({ error: "Please provide a reason" }).min(4),
    status: z
      .enum(["Approved", "Pending", "Rejected"])
      .optional()
      .default("Pending"),
    submissionDate: z.coerce.date().optional().default(new Date(Date.now())),
  })
  .refine((value) => value.endDate.valueOf() - value.startDate.valueOf() >= 0, {
    error: "Please select a valid end date",
    path: ["endDate"],
  });
