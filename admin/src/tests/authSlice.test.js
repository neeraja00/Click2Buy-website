import { describe, it, expect, beforeEach } from "vitest";
import authReducer, {
  setLoading,
  setError,
  clearError,
  loginSuccess,
  logout,
  setUser,
} from "../redux/authSlice";

describe("Admin Auth Slice", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("should handle loginSuccess and persist to localStorage", () => {
    const initialState = {
      user: null,
      token: null,
      isAuthenticated: false,
      loading: false,
      error: null,
    };

    const userPayload = { id: "admin1", email: "admin@click2buy.com", role: "admin" };
    const nextState = authReducer(
      initialState,
      loginSuccess({ user: userPayload, token: "mock_jwt_token" })
    );

    expect(nextState.isAuthenticated).toBe(true);
    expect(nextState.token).toBe("mock_jwt_token");
    expect(nextState.user).toEqual(userPayload);
    expect(localStorage.getItem("token")).toBe("mock_jwt_token");
  });

  it("should handle logout and clear localStorage", () => {
    const loggedInState = {
      user: { id: "admin1", email: "admin@click2buy.com" },
      token: "mock_token",
      isAuthenticated: true,
      loading: false,
      error: null,
    };

    const nextState = authReducer(loggedInState, logout());
    expect(nextState.isAuthenticated).toBe(false);
    expect(nextState.token).toBeNull();
    expect(nextState.user).toBeNull();
    expect(localStorage.getItem("token")).toBeNull();
  });

  it("should handle loading and error states", () => {
    const s1 = authReducer(undefined, setLoading(true));
    expect(s1.loading).toBe(true);

    const s2 = authReducer(s1, setError("Invalid login details"));
    expect(s2.error).toBe("Invalid login details");

    const s3 = authReducer(s2, clearError());
    expect(s3.error).toBeNull();
  });
});
