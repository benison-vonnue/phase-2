import type { Issue } from "../types/index.types";
import { apiRequest } from "./api";

export const loginUser = async (data: { email: string; password: string }) => {
  return apiRequest(
    "auth/login",
    {},
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    },
  );
};

export const fetchIssues = async <T>({
  params,
  token,
}: {
  params?: T;
  token: string;
}) => {
  return apiRequest("issues", params, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
};

export const addIssue = async ({
  body,
  token,
}: {
  body: Omit<Issue, "id" | "createdBy" | "createdAt">;
  token: string;
}) => {
  return apiRequest(
    "issues",
    {},
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    },
  );
};

export const editIssue = async ({
  id,
  body,
  token,
}: {
  id: string;
  body: Partial<Issue>;
  token: string;
}) => {
  return apiRequest(
    `issues/${id}`,
    {},
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    },
  );
};

export const fetchProjects = async ({ token }: { token: string }) => {
  return apiRequest(
    "projects",
    {},
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    },
  );
};

export const fetchProjectById = async ({
  id,
  token,
}: {
  id: string;
  token: string;
}) => {
  return apiRequest(
    `projects/${id}`,
    {},
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    },
  );
};

export const fetchUser = async ({ token }: { token: string }) => {
  return apiRequest(
    "auth/me",
    {},
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    },
  );
};
