import { type Request, type Response } from "express";
import {
  Message,
  HTTPError,
  TicketJSON,
  RequestBodyTicket,
  Ticket,
  Status,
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

export async function handleViewTicket(
  req: Request<{ id: string }>,
  res: Response,
) {
  const id = req.params.id;
  const json: TicketJSON = await fetchJSON();
  const ticket = json.payload.find((each) => each.id === id);
  if (!ticket) {
    throw new HTTPError("Id not found, Invalid id", 404);
  }
  res.json(ticket);
}

export async function handleUpdateStatus(
  req: Request<{ id: string }>,
  res: Response,
) {
  const id = req.params.id;
  const body: { status: Status } = req.body;
  if (!body) {
    throw new HTTPError("Invalid input", 400);
  }
  if (!body.status) {
    throw new HTTPError("Invalid input", 400);
  }
  const json: TicketJSON = await fetchJSON();
  const ticket = json.payload.find((each) => each.id === id);
  if (!ticket) {
    throw new HTTPError("Id not found, Invalid id", 404);
  }
  ticket.status = body.status;
  await updateJSON(json);

  res.json({ message: `Ticket of id: ${ticket.id} was updated` });
}

export async function handleAssignTicket(
  req: Request<{ id: string }>,
  res: Response,
) {
  const id = req.params.id;
  const body: { assignee: string } = req.body;
  if (!body) {
    throw new HTTPError("Invalid input", 400);
  }
  if (!body.assignee) {
    throw new HTTPError("Invalid input", 400);
  }
  const json: TicketJSON = await fetchJSON();
  const ticket = json.payload.find((each) => each.id === id);
  if (!ticket) {
    throw new HTTPError("Id not found, Invalid id", 404);
  }
  ticket.assignee = body.assignee;
  await updateJSON(json);

  res.json({ message: `Ticket of id: ${ticket.id} was updated` });
}

export async function handleDeleteTicket(
  req: Request<{ id: string }>,
  res: Response,
) {
  const id = req.params.id;
  const json: TicketJSON = await fetchJSON();
  const updatedJson = {
    payload: json.payload.filter((each) => each.id !== id),
  };
  await updateJSON(updatedJson);

  res.json({ message: `Ticket of id: ${id} was updated` });
}
