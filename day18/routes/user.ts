import { Router } from "express";
import {
  handleCreateUser,
  handleGetUser,
  handleUserLogin,
} from "../controllers/user";
import { authenticateToken, permit, permitAll } from "../middlewares/auth";

const router = Router();

router.post("/login", handleUserLogin);

router.use(authenticateToken);

router.post("/", permit(["administrator"]), handleCreateUser);

router.get("/", permitAll(), handleGetUser);

export default router;
