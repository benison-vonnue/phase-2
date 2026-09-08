import { Request, Response } from "express";
import {
  issueCreateBodySchema,
  issuesFilterQuerySchema,
  issuesUrlParamSchema,
  issueUpdateBodySchema,
} from "./issues.schemas";
import { IssueService } from "./issues.services";
import z from "zod";
import { AuthorisedRequest } from "../../types/index.types";

export class IssueController {
  static async list(req: Request, res: Response) {
    const parseResult = issuesFilterQuerySchema.safeParse(req.query);

    let queryObject: z.infer<typeof issuesFilterQuerySchema> = {
      sortDirection: "asc",
    };

    if (parseResult.success) {
      queryObject = parseResult.data;
    }

    const responseData = await IssueService.fetchFilteredIssues(queryObject);
    res.status(200).json({
      payload: responseData,
    });
  }
  static async create(req: AuthorisedRequest, res: Response) {
    const bodyObject = issueCreateBodySchema.parse(req.body);

    const { user } = req;

    const responseData = await IssueService.createIssue(
      bodyObject,
      user!.id,
      // "9c4af0f1-2fd0-4fed-9810-a3aa9e966ef0",
    );

    res.status(201).json({
      payload: responseData,
    });
  }
  static async update(req: AuthorisedRequest, res: Response) {
    const { id } = issuesUrlParamSchema.parse(req.params);

    const { user } = req;

    const bodyObject = issueUpdateBodySchema.parse(req.body);
    const responseData = await IssueService.updateIssue(
      bodyObject,
      id,
      // "9c4af0f1-2fd0-4fed-9810-a3aa9e966ef0",
      user!.id,
    );

    res.status(200).json({
      payload: responseData,
    });
  }
}
