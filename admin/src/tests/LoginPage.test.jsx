import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import React from "react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { MemoryRouter } from "react-router-dom";
import authReducer from "../redux/authSlice";
import LoginPage from "../pages/LoginPage";
import { authService } from "../services/authService";

vi.mock("../services/authService", () => ({
  authService: {
    adminLogin: vi.fn(),
    userLogin: vi.fn(),
  },
}));

function renderLoginPage() {
  const store = configureStore({
    reducer: {
      auth: authReducer,
    },
  });

  return {
    store,
    ...render(
      <Provider store={store}>
        <MemoryRouter>
          <LoginPage />
        </MemoryRouter>
      </Provider>
    ),
  };
}

describe("Admin LoginPage Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  it("renders email and password inputs and sign-in button", () => {
    renderLoginPage();

    expect(screen.getByPlaceholderText(/enter your email/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/enter your password/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /sign in/i })).toBeInTheDocument();
  });

  it("submits form and authenticates admin user successfully", async () => {
    const user = userEvent.setup();
    authService.adminLogin.mockResolvedValueOnce({
      success: true,
      token: "admin_jwt_token",
      user: { id: "a1", email: "admin@click2buy.com", role: "admin" },
      message: "Admin Login successful",
    });

    const { store } = renderLoginPage();

    const emailInput = screen.getByPlaceholderText(/enter your email/i);
    const passwordInput = screen.getByPlaceholderText(/enter your password/i);
    const submitBtn = screen.getByRole("button", { name: /sign in/i });

    await user.type(emailInput, "admin@click2buy.com");
    await user.type(passwordInput, "AdminPass123!");
    await user.click(submitBtn);

    await waitFor(() => {
      expect(authService.adminLogin).toHaveBeenCalledWith({
        email: "admin@click2buy.com",
        password: "AdminPass123!",
      });
      expect(store.getState().auth.isAuthenticated).toBe(true);
      expect(store.getState().auth.token).toBe("admin_jwt_token");
    });
  });
});
