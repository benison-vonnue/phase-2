import z from "zod";
import {
  issueCreateBodySchema,
  issuesFilterQuerySchema,
  issueUpdateBodySchema,
} from "./issues.schemas";
import {
  IssueCreateInput,
  IssueOrderByWithAggregationInput,
  IssueUpdateArgs,
  IssueWhereInput,
} from "../../prisma/models";
import { IssueRepository } from "./issues.repository";

export class IssueService {
  static async fetchFilteredIssues(
    queryObject: z.infer<typeof issuesFilterQuerySchema>,
  ) {
    const { search, status, priority, sortBy, sortDirection } = queryObject;

    const whereClauseObject: IssueWhereInput = {
      title: {
        contains: search,
        mode: "insensitive",
      },
      status,
      priority,
    };
    const orderByObject: IssueOrderByWithAggregationInput = {};
    if (sortBy) {
      orderByObject[sortBy] = sortDirection;
    }

    return await IssueRepository.get(whereClauseObject, orderByObject);
  }

  static async createIssue(
    body: z.infer<typeof issueCreateBodySchema>,
    userId: string,
  ) {
    const { title, tags, dueDate, priority, status } = body;

    const issue: IssueCreateInput = {
      title,
      dueDate,
      tags,
      status,
      priority,
      createdBy: {
        connect: {
          id: userId,
        },
      },
    };

    return await IssueRepository.create(issue);
  }

  static async updateIssue(
    body: z.infer<typeof issueUpdateBodySchema>,
    id: string,
    userId: string,
  ) {
    const { title, dueDate, tags, priority, status } = body;
    const issueUpdateClause: IssueUpdateArgs = {
      where: {
        id: id,
      },
      data: {
        title,
        dueDate,
        tags,
        priority,
        status,
        createdByUserId: userId,
      },
    };

    return await IssueRepository.update(issueUpdateClause);
  }
}
