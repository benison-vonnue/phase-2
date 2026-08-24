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

/**
 * @openapi
 * /tickets:
 *   get:
 *     summary: List tickets with pagination
 *     tags: [Tickets]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Paginated ticket list
 */

router.get("/", permitAll(), handleListTickets);

/**
 * @openapi
 * /tickets:
 *   post:
 *     summary: Create a ticket
 *     tags: [Tickets]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Ticket created
 *     requestBody:
 *       required: true
 *       content:
 *          application/json:
 *            schema:
 *             type: object
 *             required: true
 *             properties:
 *               title: {type: string}
 *               description: {type: string}
 *               priority: {type: string}
 *               category_id: {type: number}
 *
 */

router.post("/", permitAll(), handleCreateTicket);

/**
 * @openapi
 * /tickets/{id}:
 *   get:
 *     summary: view a ticket by id
 *     tags: [Tickets]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Ticket found
 */

router.get("/:id", permitAll(), handleViewTicket);

/**
 * @openapi
 * /tickets/{id}/status:
 *   patch:
 *     summary: update status of ticket by id
 *     tags: [Tickets]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Ticket Status Updated
 *     requestBody:
 *       required: true
 *       content:
 *          application/json:
 *            schema:
 *             type: object
 *             required: status
 *             properties:
 *               status: {type: string}
 */

router.patch(
  "/:id/status",
  permit(["administrator", "agent"]),
  handleUpdateStatus,
);

/**
 * @openapi
 * /tickets/{id}/assignee:
 *   patch:
 *     summary: update assignee of ticket by id
 *     tags: [Tickets]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Ticket Assignee Updated
 *     requestBody:
 *       required: true
 *       content:
 *          application/json:
 *            schema:
 *             type: object
 *             required: assignee
 *             properties:
 *               assignee: {type: number}
 */

router.patch("/:id/assignee", permit(["administrator"]), handleAssignTicket);

/**
 * @openapi
 * /tickets/{id}:
 *   delete:
 *     summary: update status of ticket by id
 *     tags: [Tickets]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Ticket Deleted
 */

router.delete("/:id", permit(["administrator"]), handleDeleteTicket);

export default router;
