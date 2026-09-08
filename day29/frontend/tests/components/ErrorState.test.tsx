import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ErrorState from "../../src/components/common/ErrorState";
import "@testing-library/jest-dom/vitest";

describe("Testing Error State", () => {
  it("renders error state", () => {
    render(<ErrorState message="testing if error is working" />);

    expect(screen.getByText("testing if error is working")).toBeInTheDocument();
  });
});
