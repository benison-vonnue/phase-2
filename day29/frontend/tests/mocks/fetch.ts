import { vi } from "vitest";

export const filterMockFn = vi.fn();
export const addIssueBodyFn = vi.fn();

vi.mock("../../src/utils/fetch.ts", () => {
  return {
    fetchUser: async () => ({
      json: async () => ({
        payload: {
          username: "Test user",
          avatarUrl: "https://picsum.photos/random/300",
        },
      }),
    }),
    loginUser: async () => ({
      ok: true,
      json: async () => ({
        payload: {
          id: "db65c845-0056-449b-9b5d-ffbf275bb09c",
        },
        token: "some token",
      }),
    }),
    fetchIssues: async <T>({ params }: { params: T }) => {
      filterMockFn(params);
      return {
        ok: true,
        json: async () => ({
          payload: [],
        }),
      };
    },
    addIssue: async <T>({ body }: { body: T }) => {
      addIssueBodyFn(body);
      return {
        ok: true,
        json: async () => ({
          payload: [],
        }),
      };
    },
  };
});
