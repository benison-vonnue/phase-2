import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import IssueSection from "../../src/components/IssueSection";
import { MemoryRouter } from "react-router";
import AuthProvider from "../../src/context/AuthContext";
import { addIssueBodyFn, filterMockFn } from "../mocks/fetch";
import { act } from "react";

describe("Testing issue section component", () => {
  it("Testing if issue section is rendering", async () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <IssueSection />
        </AuthProvider>
      </MemoryRouter>,
    );

    expect(screen.getByText("Loading")).toBeInTheDocument();

    const heading = await screen.findByRole("heading");

    expect(screen.getByText("No issue found")).toBeInTheDocument();
  });

  it("Testing if add issue modal appears in issue section", async () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <IssueSection />
        </AuthProvider>
      </MemoryRouter>,
    );

    const btns = await screen.findAllByRole("button");

    btns[0].click();

    const formHeader = await screen.findByText("New Issue");

    expect(formHeader).toBeInTheDocument();
  });

  it("Testing if add issue modal appears in issue section", async () => {
    const { container } = render(
      <MemoryRouter>
        <AuthProvider>
          <IssueSection />
        </AuthProvider>
      </MemoryRouter>,
    );

    const btns = await screen.findAllByRole("button");

    btns[0].click();

    const title = await screen.findByLabelText("Title");
    const priority = await screen.findByLabelText("Priority");
    const dueDate = await screen.findByLabelText("Due Date");
    const tag = await screen.findByLabelText("Tags");

    act(() => {
      fireEvent.change(title as HTMLInputElement, {
        target: { value: "some value" },
      });

      fireEvent.change(priority as HTMLSelectElement, {
        target: { value: "low" },
      });

      fireEvent.change(dueDate as HTMLInputElement, {
        target: { value: "2026-10-12" },
      });

      fireEvent.change(tag as HTMLInputElement, {
        target: { value: "tag1, tag2, tag3" },
      });
    });

    const btn = await screen.findByRole("button", { name: /submit/i });

    fireEvent.click(btn);

    await waitFor(() => {
      expect(addIssueBodyFn.mock.lastCall).toStrictEqual([
        {
          dueDate: "Mon Oct 12 2026 05:30:00 GMT+0530 (India Standard Time)",
          priority: "low",
          status: "open",
          tags: ["tag1", "tag2", "tag3"],
          title: "some value",
        },
      ]);
    });
  });

  it("testing filtering in issue section", async () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <IssueSection />
        </AuthProvider>
      </MemoryRouter>,
    );

    const btns = await screen.findAllByRole("button");

    btns[1].click();

    const input = await screen.findByRole<HTMLInputElement>("textbox");

    fireEvent.change(input, { target: { value: "new value" } });

    await screen.findByRole<HTMLInputElement>("textbox");

    await waitFor(
      () => {
        expect(filterMockFn.mock.lastCall).toStrictEqual([
          {
            search: "new value",
          },
        ]);
      },
      { timeout: 400 },
    );
  });
});
