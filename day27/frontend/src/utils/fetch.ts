import { apiRequest } from "./api";

export const fetchIssues = async () => {
  return apiRequest("issues");
};

export const fetchProjects = async () => {
  return apiRequest("projects");
};

export const fetchProjectById = async (id: string) => {
  return apiRequest(`projects/${id}`);
};
