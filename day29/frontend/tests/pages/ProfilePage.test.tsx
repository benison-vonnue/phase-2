import { describe, expect, it } from "vitest";
import ProfilePage from "../../src/pages/ProfilePage";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import AuthProvider from "../../src/context/AuthContext";
import "@testing-library/jest-dom/vitest";

describe("Testing profile page", () => {
  it("Testing if profile page is view data", async () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <ProfilePage />
        </AuthProvider>
      </MemoryRouter>,
    );

    expect(document.title).toBe("Profile | Dashboard");

    expect(await screen.findByText("Test user")).toBeInTheDocument();
  });
});
