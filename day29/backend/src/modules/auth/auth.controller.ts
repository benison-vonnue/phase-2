import { Request, Response } from "express";
import { authLoginBodySchema } from "./auth.schemas";
import { AuthService } from "./auth.service";
import { AuthorisedRequest } from "../../types/index.types";

export class AuthController {
  static async login(req: Request, res: Response) {
    const { email, password } = authLoginBodySchema.parse(req.body);
    const responseData = await AuthService.loginUser(email, password);
    res.status(200).json(responseData);
  }

  static async me(req: AuthorisedRequest, res: Response) {
    const { user } = req;

    const responseData = await AuthService.fetchUser(user!.id);

    res.status(200).json({
      payload: responseData,
    });
  }
}
