import { Router } from "express";
import {
  handleAssignTicket,
  handleCreateTicket,
  handleDeleteTicket,
  handleListTickets,
  handleUpdateStatus,
  handleViewTicket,
} from "../controllers/ticket";
import { authenticateToken, permit, permitAll } from "../middlewares/auth";

const router = Router();

router.use(authenticateToken);

router.get("/", permitAll(), handleListTickets);

router.post("/", permitAll(), handleCreateTicket);

router.get("/:id", permitAll(), handleViewTicket);

router.patch(
  "/:id/status",
  permit(["administrator", "agent"]),
  handleUpdateStatus,
);

router.patch("/:id/assignee", permit(["administrator"]), handleAssignTicket);

router.delete("/:id", permit(["administrator"]), handleDeleteTicket);

export default router;
