import { Router } from "express";
import {
  handleAssignTicket,
  handleCreateTicket,
  handleDeleteTicket,
  handleListTickets,
  handleUpdateStatus,
  handleViewTicket,
} from "../controllers/ticket";
import { authenticateToken } from "../middlewares/auth";

const router = Router();

router.use(authenticateToken);

router.get("/", handleListTickets);

router.post("/", handleCreateTicket);

router.get("/:id", handleViewTicket);

router.patch("/:id/status", handleUpdateStatus);

router.patch("/:id/assignee", handleAssignTicket);

router.delete("/:id", handleDeleteTicket);

export default router;
