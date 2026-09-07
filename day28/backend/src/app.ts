import express, { type Express, type Request, type Response } from "express";
``;
import cors from "cors";
import { prisma } from "./lib/prisma.ts";
import { projectRoutes } from "./modules/projects/projects.routes.ts";
import { issueRoutes } from "./modules/issues/issues.routes.ts";
import {
  errorHandlerMiddleware,
  pageNotFoundMiddleware,
} from "./middleware/error.middleware.ts";
import "dotenv/config";
import { authRoutes } from "./modules/auth/auth.routes.ts";
import swaggerUi from "swagger-ui-express";
import swaggerJson from "./swagger.json";

const app: Express = express();

app.use(cors());

app.use(express.json());

app.set("db", prisma);

app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerJson));

app.get("/health", async (_req: Request, res: Response) => {
  await prisma.$queryRaw`SELECT * FROM User`;
  res.json({
    status: "up",
  });
});

app.use("/api/auth", authRoutes);

app.use("/api/projects", projectRoutes);

app.use("/api/issues", issueRoutes);

app.use(pageNotFoundMiddleware);

app.use(errorHandlerMiddleware);

export default app;
