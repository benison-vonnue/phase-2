import type { Request, Response } from "express";
import { ProjectRepository } from "./projects.repository";
import { projectUrlParamSchema } from "./projects.schemas";

export class ProjectController {
  static async list(req: Request, res: Response) {
    const responseData = await ProjectRepository.getAllProjects();
    res.status(200).json({
      payload: responseData,
    });
  }
  static async view(req: Request, res: Response) {
    const { id } = projectUrlParamSchema.parse(req.params);

    const responseData = await ProjectRepository.getProjectById(id);

    res.status(200).json({
      payload: responseData,
    });
  }
}
