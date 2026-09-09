import { prisma } from "../../lib/prisma";

export class ProjectRepository {
  static async getAllProjects() {
    return prisma.project.findMany();
  }

  static async getProjectById(id: string) {
    return prisma.project.findFirst({
      where: {
        id: id,
      },
    });
  }
}
