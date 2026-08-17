import express, { type Express, type Request, type Response } from "express";
import tickets from "./routes";
import { errorHandler, logger, notFound } from "./middleware";

const app: Express = express();

app.use(express.json());

app.use(logger);

app.get("/health", (req: Request, res: Response) => {
  res.json({ status: "up" });
});

app.use("/tickets", tickets);

app.use(notFound);

app.use(errorHandler);

export default app;
