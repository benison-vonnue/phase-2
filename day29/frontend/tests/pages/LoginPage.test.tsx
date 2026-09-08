import { describe, expect, it } from "vitest";
import LoginPage from "../../src/pages/LoginPage";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router";
import AuthProvider from "../../src/context/AuthContext";

function LocationDisplay() {
  const location = useLocation();
  return <div data-testid="location">{location.pathname}</div>;
}

describe("Testing Login Page", () => {
  it("Testing if login page rendered", () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <LoginPage />
        </AuthProvider>
      </MemoryRouter>,
    );
    expect(screen.getByRole("heading")).toHaveTextContent("Login");
  });

  it("Testing input fields", async () => {
    const { container } = render(
      <MemoryRouter>
        <AuthProvider>
          <LocationDisplay />
          <LoginPage />
        </AuthProvider>
      </MemoryRouter>,
    );
    const loginIdInput = container.querySelector<HTMLInputElement>("#loginId");
    const passwordInput =
      container.querySelector<HTMLInputElement>("#password");

    loginIdInput!.value = "benison@example.com";
    passwordInput!.value = "password";

    const btn = screen.getByRole("button");

    await btn.click();

    const el = await screen.findByTestId("location");

    expect(el.textContent).toBe("/");
  });
});
