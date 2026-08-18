import { Router } from "express";
import {
  handleCreateUser,
  handleGetUser,
  handleUserLogin,
} from "../controllers/user";
import { authenticateToken } from "../middlewares/auth";

const router = Router();

router.post("/", handleCreateUser);

router.post("/login", handleUserLogin);

router.use(authenticateToken);

router.get("/", handleGetUser);

export default router;
