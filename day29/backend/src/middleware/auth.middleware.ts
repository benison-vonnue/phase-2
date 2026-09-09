import { NextFunction, Response } from "express";
import { ForbiddenEntry } from "../utils/error";
import jwt from "jsonwebtoken";
import "dotenv/config";
import { AuthorisedRequest, JwtPayloadUser } from "../types/index.types";

export function useAuth(
  req: AuthorisedRequest,
  res: Response,
  next: NextFunction,
) {
  const { authorization } = req.headers;
  if (!authorization) {
    throw new ForbiddenEntry();
  }

  const token = authorization.split(" ")[1];

  if (!token) {
    throw new ForbiddenEntry();
  }

  jwt.verify(token, process.env.JWT_SECRET as string);

  const user = jwt.decode(token);

  req.user = user as JwtPayloadUser;

  next();
}
