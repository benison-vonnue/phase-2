import { type Request, type Response } from "express";
import {
  Message,
  HTTPError,
  TicketJSON,
  RequestBodyTicket,
  Ticket,
} from "./types.ts";
import { fetchJSON, updateJSON } from "./utils.ts";

export async function handleListTickets(req: Request, res: Response) {
  const data: TicketJSON = await fetchJSON();
  res.json(data.payload);
}

export async function handleCreateTicket(req: Request, res: Response) {}

export function handleViewTicket() {}

export function handleUpdateStatus() {}

export function handleAssignTicket() {}

export function handleDeleteTicket() {}
