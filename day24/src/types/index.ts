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
