import { prisma } from "../../lib/prisma";
import { UserFindFirstArgs } from "../../prisma/models";

export class AuthRespository {
  static async findUser(args: UserFindFirstArgs) {
    return prisma.user.findFirst(args);
  }
}
