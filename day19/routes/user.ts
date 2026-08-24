import { Router } from "express";
import {
  handleCreateUser,
  handleGetUser,
  handleUserLogin,
} from "../controllers/user";
import { authenticateToken, permit, permitAll } from "../middlewares/auth";

const router = Router();

/**
 * @openapi
 * /api/auth/login:
 *   post:
 *     summary: Logs in a user
 *     tags: [Auth]
 *     responses:
 *       200:
 *         description: User Logged In
 *     requestBody:
 *       required: true
 *       content:
 *          application/json:
 *            schema:
 *             type: object
 *             required: email, password
 *             properties:
 *               email: {type: string, format: email, example: user@example.com}
 *               password: {type: string, format: password, example: password}
 */

router.post("/login", handleUserLogin);

router.use(authenticateToken);

/**
 * @openapi
 * /api/auth/users:
 *   post:
 *     summary: Creates a user
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: User Created
 *     requestBody:
 *       required: true
 *       content:
 *          application/json:
 *            schema:
 *             type: object
 *             required: name, email, password, role
 *             properties:
 *               name: {type: string, example: John}
 *               email: {type: string, format: email, example: user@example.com}
 *               password: {type: string, format: password, example: password}
 *               role: {type: string, example: user}
 */

router.post("/users", permit(["administrator"]), handleCreateUser);

/**
 * @openapi
 * /api/auth/me:
 *   get:
 *     summary: Fetchs current user details
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User Fetched
 */

router.get("/me", permitAll(), handleGetUser);

export default router;
