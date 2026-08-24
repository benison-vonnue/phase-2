import { HTTPError, QueryOptions, Status, Ticket, User } from "../types";
import prisma from "./init";

export async function getTickets(
  options: QueryOptions,
  user: Omit<User, "hashed_password">,
) {
  const {
    page,
    pageSize,
    priority,
    assignee,
    search,
    sortDirection,
    sortField,
    status,
  } = options;

  // Calc skip count
  const skipCount = page * pageSize;

  // Creates where object
  const whereObject = {
    assignee: {
      assignee_id: assignee,
    },
    title: search,
    priority,
    status,
  };

  // Create Order By Object
  const orderObject: Record<string, "asc" | "desc"> = {};
  orderObject[sortField] = sortDirection;

  // Finds total counts of tickets

  try {
    if (user.role === "administrator") {
      const total = await prisma.tickets.count();
      const dbResponse = await prisma.tickets.findMany({
        take: pageSize,
        skip: skipCount,
        where: whereObject,
        orderBy: orderObject,
      });
      return {
        payload: dbResponse,
        total,
        page: page,
        limit: pageSize,
      };
    }
    if (user.role === "agent") {
      const dbResponse = await prisma.users
        .findFirst({
          where: {
            user_id: user.user_id,
          },
        })
        .assignedTo({
          take: pageSize,
          skip: skipCount,
          where: whereObject,
          orderBy: orderObject,
        });
      const total = dbResponse?.length;
      return {
        payload: dbResponse,
        total,
        page: page,
        limit: pageSize,
      };
    }

    if (user.role === "customer") {
      const dbResponse = await prisma.users
        .findFirst({
          where: {
            user_id: user.user_id,
          },
        })
        .created({
          take: pageSize,
          skip: skipCount,
          where: whereObject,
          orderBy: orderObject,
        });
      const total = dbResponse?.length;
      return {
        payload: dbResponse,
        total,
        page: page,
        limit: pageSize,
      };
    }
  } catch (err) {
    throw new HTTPError("Enter a valid query params", 400);
  }
}

export async function addTicket(ticket: Ticket) {
  try {
    const newTicket = await prisma.tickets.create({
      data: {
        title: ticket.title,
        description: ticket.description,
        priority: ticket.priority,
        status: ticket.status,
        category_id: ticket.category_id,
        customer_id: ticket.customer_id,
      },
    });
    return newTicket;
  } catch (err) {
    throw new HTTPError("Invalid input", 400);
  }
}

export async function getTicket(
  id: number,
  user: Omit<User, "hashed_password">,
) {
  try {
    if (user.role === "administrator") {
      const ticket = await prisma.tickets.findFirst({
        where: {
          ticket_id: id,
        },
      });
      return ticket;
    }
    if (user.role === "agent") {
      const ticket = await prisma.tickets.findFirst({
        where: {
          ticket_id: id,
          assignee_id: user.user_id,
        },
      });
      return ticket;
    }
    if (user.role === "customer") {
      const ticket = await prisma.tickets.findFirst({
        where: {
          ticket_id: id,
          customer_id: user.user_id,
        },
      });
      return ticket;
    }
  } catch (err) {
    throw new HTTPError((err as Error).message, 400);
  }
}

export async function updateStatus(
  id: number,
  status: Status,
  user: Omit<User, "hashed_password">,
) {
  try {
    if (user.role === "administrator") {
      const ticket = await prisma.tickets.update({
        where: {
          ticket_id: id,
        },
        data: {
          status: status,
        },
      });
      return ticket;
    }
    if (user.role === "agent") {
      const ticket = await prisma.tickets.update({
        where: {
          ticket_id: id,
          assignee_id: user.user_id,
        },
        data: {
          status: status,
        },
      });
      return ticket;
    }
    throw new Error("page not found");
  } catch (err) {
    throw new HTTPError((err as Error).message, 400);
  }
}

export async function updateAssignee(id: number, assigneeId: number) {
  try {
    const ticket = await prisma.tickets.update({
      where: {
        ticket_id: id,
      },
      data: {
        assignee_id: assigneeId,
      },
    });
    return ticket;
  } catch (err) {
    throw new HTTPError((err as Error).message, 400);
  }
}

export async function deleteTicket(id: number) {
  try {
    const ticket = await prisma.tickets.delete({
      where: {
        ticket_id: id,
      },
    });
    return ticket;
  } catch (err) {
    throw new HTTPError((err as Error).message, 400);
  }
}
