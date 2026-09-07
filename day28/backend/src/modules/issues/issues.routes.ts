import { Router } from "express";
import { IssueController } from "./issues.controller";
import { useAuth } from "../../middleware/auth.middleware";

export const issueRoutes = Router();

issueRoutes.use(useAuth);

issueRoutes.get("/", IssueController.list);

issueRoutes.post("/", IssueController.create);

issueRoutes.patch("/:id", IssueController.update);
