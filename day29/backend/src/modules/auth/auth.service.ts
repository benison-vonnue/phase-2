import { UserFindFirstArgs } from "../../prisma/models";
import bycrpt from "bcrypt";
import { AuthRespository } from "./auth.repository";
import { InvalidUserInput, UserNotFound } from "../../utils/error";
import "dotenv/config";
import jwt from "jsonwebtoken";

export class AuthService {
  static async loginUser(email: string, password: string) {
    const userFindClause: UserFindFirstArgs = {
      where: {
        email: email,
      },
    };

    const user = await AuthRespository.findUser(userFindClause);

    if (!user) {
      throw new UserNotFound();
    }

    const result = await bycrpt.compare(password, user.passwordHash);

    if (!result) {
      throw new InvalidUserInput();
    }

    const payload = {
      id: user.id,
      role: "USER",
    };

    const secret = process.env.JWT_SECRET as string;

    const token = jwt.sign(payload, secret, {
      expiresIn: "5h",
    });
    return {
      payload,
      token,
    };
  }
  static async fetchUser(userId: string) {
    const userFindClause: UserFindFirstArgs = {
      where: {
        id: userId,
      },
      select: {
        id: true,
        name: true,
        username: true,
        email: true,
        avatarUrl: true,
        issuesRaised: {
          select: {
            title: true,
          },
        },
      },
    };

    const user = await AuthRespository.findUser(userFindClause);

    if (!user) {
      throw new UserNotFound();
    }

    return user;
  }
}
