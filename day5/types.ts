export interface Ticket {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  status: Status;
  assignee?: string;
}

export type RequestBodyTicket = Omit<Ticket, "id" | "status" | "assignee">;

export interface TicketJSON {
  payload: Ticket[];
}

export type Priority = "low" | "medium" | "high";

export type Status = "pending" | "complete";

export interface Message {
  message: string;
}

export class HTTPError extends Error {
  statusCode: number;
  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
  }
}
