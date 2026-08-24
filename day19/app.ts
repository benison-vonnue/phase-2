import express, { type Express, type Request, type Response } from "express";
import tickets from "./routes/ticket";
import users from "./routes/user";
import { errorHandler, notFound } from "./middlewares/error";
import { morganMiddleware } from "./middlewares/logger";
import prisma from "./database/init";
import hpp from "hpp";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import { setRequestId } from "./middlewares/id";
import swaggerJSDoc from "swagger-jsdoc";

const rateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  message: {
    error: "Too many requests from this IP, please try again later",
  },
  statusCode: 429,
});

const swaggerSpec = swaggerJSDoc({
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Ticketflow API",
      version: "1.0.0",
    },
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
  },
  apis: ["routes/*.ts"],
});

const app: Express = express();

app.use(setRequestId());

app.use(express.urlencoded({ extended: true, limit: "1kb" }));
app.use(express.json({ limit: "5kb" }));

app.use(hpp());

app.use(helmet());

app.use(rateLimiter);

app.use(cors());

if (!(process.env.NODE_ENV === "test")) {
  app.use(morganMiddleware);
}

app.set("prisma", prisma);

app.get("/health", async (_req: Request, res: Response) => {
  res.json({ status: "up" });
});

app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use("/api/auth", users);

app.use("/api/tickets", tickets);

app.use(notFound);

app.use(errorHandler);

export default app;
