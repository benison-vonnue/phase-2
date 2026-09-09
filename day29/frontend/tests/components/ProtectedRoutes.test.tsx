import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ProfilePage from "../../src/pages/ProfilePage";
import LoginPage from "../../src/pages/LoginPage";
import PrivateRoute from "../../src/features/auth/PrivateRoute";
import "@testing-library/jest-dom/vitest";
import { MemoryRouter, Route, Routes, useLocation } from "react-router";
import AuthProvider from "../../src/context/AuthContext";

function LocationDisplay() {
  const location = useLocation();
  return <div data-testid="location">{location.pathname}</div>;
}

describe("Testing protected routes component", () => {
  it("Go to profile page without auth", async () => {
    render(
      <MemoryRouter initialEntries={["/profile"]}>
        <AuthProvider>
          <LocationDisplay />
          <Routes>
            <Route element={<PrivateRoute role="USER" />}>
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/login" element={<LoginPage />} />
            </Route>
          </Routes>
        </AuthProvider>
      </MemoryRouter>,
    );
    const el = await screen.findByTestId("location");

    expect(el.textContent).toBe("/login");
  });
});
