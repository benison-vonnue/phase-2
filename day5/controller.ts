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

export async function handleCreateTicket(req: Request, res: Response) {
  const requestBody: RequestBodyTicket = req.body;

  if (!requestBody) {
    throw new HTTPError("Invalid Input", 400);
  }

  if (!requestBody.title) {
    throw new HTTPError("Title not found", 400);
  }

  if (!requestBody.description) {
    throw new HTTPError("Desciption not found", 400);
  }

  if (!requestBody.priority) {
    throw new HTTPError("Priority not found", 400);
  }

  const ticket: Ticket = {
    id: crypto.randomUUID(),
    title: requestBody.title,
    description: requestBody.description,
    priority: requestBody.priority,
    status: "pending",
  };

  const json: TicketJSON = await fetchJSON();

  json.payload.push(ticket);

  await updateJSON(json);

  res.json({ message: `Ticket of id: ${ticket.id} was added` });
}

export function handleViewTicket() {}

export function handleUpdateStatus() {}

export function handleAssignTicket() {}

export function handleDeleteTicket() {}
