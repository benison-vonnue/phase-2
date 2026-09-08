import { Request } from "express";

export interface JwtPayloadUser {
  id: string;
  role: "USER";
}

export interface AuthorisedRequest extends Request {
  user?: JwtPayloadUser;
}
