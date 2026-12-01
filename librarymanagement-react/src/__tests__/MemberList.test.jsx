import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import MemberList from "../pages/Members/MemberList";
import api from "../services/api";

const mockNavigate = jest.fn();

jest.mock("../services/api", () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
    delete: jest.fn(),
  },
}));

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
}));

describe("MemberList", () => {
  const members = [
    {
      memberId: 1,
      fullName: "Nishita",
      email: "nishita@test.com",
      phone: "9999999999",
      address: "Hyderabad",
      membershipDate: "2026-01-10T00:00:00",
      isActive: true,
    },
    {
      memberId: 2,
      fullName: "Rahul",
      email: "rahul@test.com",
      phone: "8888888888",
      address: "Pune",
      membershipDate: "2026-02-10T00:00:00",
      isActive: false,
    },
  ];

  beforeEach(() => {
    jest.spyOn(console, "log").mockImplementation(() => {});
    api.get.mockResolvedValue({ data: members });
    api.delete.mockResolvedValue({});
  });

  afterEach(() => {
    console.log.mockRestore();
  });

  test("loads and displays members", async () => {
    render(
      <MemoryRouter>
        <MemberList />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText("Nishita")).toBeInTheDocument();
      expect(screen.getByText("Rahul")).toBeInTheDocument();
      expect(screen.getByText("Active")).toBeInTheDocument();
      expect(screen.getByText("Inactive")).toBeInTheDocument();
    });
  });

  test("filters members by search text", async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <MemberList />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText("Nishita")).toBeInTheDocument();
    });

    await user.type(screen.getByPlaceholderText("Search Member..."), "rahul");

    expect(screen.queryByText("Nishita")).not.toBeInTheDocument();
    expect(screen.getByText("Rahul")).toBeInTheDocument();
  });

  test("deletes member when confirmed", async () => {
    const user = userEvent.setup();
    window.confirm = jest.fn(() => true);

    render(
      <MemoryRouter>
        <MemberList />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText("Nishita")).toBeInTheDocument();
    });

    const deleteButtons = screen.getAllByRole("button", { name: /Delete/i });
    await user.click(deleteButtons[0]);

    await waitFor(() => {
      expect(api.delete).toHaveBeenCalledWith("/Members/1");
      expect(api.get).toHaveBeenCalledTimes(2);
    });
  });

  test("navigates back to dashboard", async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <MemberList />
      </MemoryRouter>
    );

    await user.click(screen.getByRole("button", { name: /Back/i }));
    expect(mockNavigate).toHaveBeenCalledWith("/Dashboard");
  });
});
