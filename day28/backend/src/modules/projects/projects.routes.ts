import { Router } from "express";
import { ProjectController } from "./projects.controller";
import { useAuth } from "../../middleware/auth.middleware";

export const projectRoutes = Router();

projectRoutes.use(useAuth);

projectRoutes.get("/", ProjectController.list);

projectRoutes.get("/:id", ProjectController.view);
