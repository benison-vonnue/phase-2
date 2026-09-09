import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import EmptyState from "../../src/components/common/EmptyState";

describe("Testing Empty State Component", () => {
  it("Renders Empty State", () => {
    render(<EmptyState />);

    expect(screen.getByText("No issue found")).toBeInTheDocument();
  });
});
