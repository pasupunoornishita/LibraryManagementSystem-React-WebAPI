import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { toast } from "react-toastify";
import Login from "../pages/Login";
import api from "../services/api";

const mockNavigate = jest.fn();

jest.mock("../services/api", () => ({
  __esModule: true,
  default: {
    post: jest.fn(),
  },
}));

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
}));

jest.mock("react-toastify", () => ({
  ToastContainer: () => null,
  toast: {
    success: jest.fn(),
    error: jest.fn(),
  },
}));

describe("Login", () => {
  test("renders login form fields", () => {
    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    );

    expect(screen.getByPlaceholderText("Email")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Password")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Login/i })).toBeInTheDocument();
  });

  test("stores token and navigates on successful login", async () => {
    const user = userEvent.setup();

    api.post.mockResolvedValueOnce({
      data: {
        token: "jwt-token",
        username: "admin",
        role: "Admin",
      },
    });

    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    );

    await user.type(screen.getByPlaceholderText("Email"), "admin@test.com");
    await user.type(screen.getByPlaceholderText("Password"), "password123");
    await user.click(screen.getByRole("button", { name: /Login/i }));

    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith("/Auth/Login", {
        email: "admin@test.com",
        password: "password123",
      });
    });

    expect(localStorage.getItem("token")).toBe("jwt-token");
    expect(localStorage.getItem("username")).toBe("admin");
    expect(localStorage.getItem("role")).toBe("Admin");
    expect(mockNavigate).toHaveBeenCalledWith("/dashboard", { replace: true });
  });

  test("shows error toast on failed login", async () => {
    const user = userEvent.setup();

    api.post.mockRejectedValueOnce(new Error("Unauthorized"));

    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    );

    await user.type(screen.getByPlaceholderText("Email"), "wrong@test.com");
    await user.type(screen.getByPlaceholderText("Password"), "badpass");
    await user.click(screen.getByRole("button", { name: /Login/i }));

    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith("Invalid Email or Password");
    });
  });
});
