export type Priority = "" | "low" | "medium" | "high";

export type Status = "" | "open" | "completed";

export type SortBy = "" | "date_time" | "priority" | "status";

export type SortDirection = "asc" | "desc";

export interface FilterOptions {
  search: string;
  priority: Priority;
  status: Status;
  sortBy: SortBy;
  sortDirection: SortDirection;
}
