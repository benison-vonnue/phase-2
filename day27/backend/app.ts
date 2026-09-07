import express, { type Express, type Request, type Response } from "express";
import { ISSUES, PROJECTS } from "./utils/constants.ts";
import cors from "cors";

const app: Express = express();

app.use(cors());

app.get("/api/projects", (_req: Request, res: Response) => {
  res.status(200).json({ payload: PROJECTS });
});

app.get("/api/issues", (_req: Request, res: Response) => {
  res.status(200).json({ payload: ISSUES });
});

app.get("/api/projects/:id", (req: Request, res: Response) => {
  const { id } = req.params;

  const project = PROJECTS.find((each) => each.id === id);

  if (!project) {
    res.status(404).json({
      error: {
        status: 404,
        message: "resource not found",
      },
    });
    return;
  }

  res.status(200).json({
    payload: project,
  });
});

export default app;
