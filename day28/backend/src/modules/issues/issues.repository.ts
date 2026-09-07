import { prisma } from "../../lib/prisma";
import {
  IssueCreateInput,
  IssueOrderByWithAggregationInput,
  IssueUpdateArgs,
  IssueWhereInput,
} from "../../prisma/models";

export class IssueRepository {
  static async get(
    whereClauseObject: IssueWhereInput,
    orderByObject: IssueOrderByWithAggregationInput,
  ) {
    return prisma.issue.findMany({
      where: whereClauseObject,
      orderBy: orderByObject,
    });
  }

  static async create(issue: IssueCreateInput) {
    return prisma.issue.create({
      data: issue,
    });
  }

  static async update(issueUpdateClause: IssueUpdateArgs) {
    return prisma.issue.update(issueUpdateClause);
  }
}
