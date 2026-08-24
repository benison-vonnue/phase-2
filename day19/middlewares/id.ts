import { randomUUID } from "node:crypto";
import { contextStorage } from "../utils/contextStorage";
import { NextFunction, Request, Response } from "express";

export function setRequestId() {
  return function (_req: Request, _res: Response, next: NextFunction) {
    let requestId = randomUUID();
    const store = contextStorage().getStore();

    if (!store) {
      return contextStorage().run({ requestId }, next);
    }

    if (store && !store.requestId) {
      store.requestId = requestId;
      return next();
    }

    return next();
  };
}
