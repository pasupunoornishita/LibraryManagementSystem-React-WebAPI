import { render, screen, waitFor } from "@testing-library/react";
import Dashboard from "../pages/Dashboard";
import api from "../services/api";

jest.mock("../services/api", () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
  },
}));

jest.mock("../layouts/MainLayout", () => ({
  __esModule: true,
  default: ({ children }) => <div data-testid="main-layout">{children}</div>,
}));

jest.mock("../components/DashboardCards", () => ({
  __esModule: true,
  default: () => <div>DashboardCards</div>,
}));

jest.mock("../components/PieChart", () => ({
  __esModule: true,
  default: () => <div>PieChart</div>,
}));

jest.mock("../components/BarChart", () => ({
  __esModule: true,
  default: () => <div>BarChart</div>,
}));

jest.mock("../components/RecentActivity", () => ({
  __esModule: true,
  default: () => <div>RecentActivity</div>,
}));

jest.mock("../components/TopBooks", () => ({
  __esModule: true,
  default: () => <div>TopBooks</div>,
}));

jest.mock("../components/RecentMembers", () => ({
  __esModule: true,
  default: () => <div>RecentMembers</div>,
}));

describe("Dashboard", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.spyOn(console, "log").mockImplementation(() => {});
  });

  afterEach(() => {
    jest.useRealTimers();
    console.log.mockRestore();
  });

  const mockData = {
    statistics: {
      totalBooks: 5,
      totalMembers: 5,
      booksIssued: 2,
      availableBooks: 63,
      overdueBooks: 2,
      totalFineCollected: 10,
      returnedBooks: 3,
    },
    recentIssues: [],
    topBooks: [],
    recentMembers: [],
  };

  test("shows loading state initially", () => {
    api.get.mockReturnValue(new Promise(() => {}));
    render(<Dashboard />);
    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });

  test("loads and renders dashboard sections", async () => {
    api.get.mockResolvedValue({ data: mockData });

    render(<Dashboard />);

    await waitFor(() => {
      expect(screen.getByTestId("main-layout")).toBeInTheDocument();
    });

    expect(screen.getByText("DashboardCards")).toBeInTheDocument();
    expect(screen.getByText("Books Overview")).toBeInTheDocument();
    expect(screen.getByText("Issue & Return")).toBeInTheDocument();
    expect(screen.getByText("PieChart")).toBeInTheDocument();
    expect(screen.getByText("BarChart")).toBeInTheDocument();
    expect(screen.getByText("RecentActivity")).toBeInTheDocument();
    expect(screen.getByText("TopBooks")).toBeInTheDocument();
    expect(screen.getByText("RecentMembers")).toBeInTheDocument();
  });

  test("refreshes dashboard on interval", async () => {
    api.get.mockResolvedValue({ data: mockData });

    render(<Dashboard />);

    await waitFor(() => {
      expect(api.get).toHaveBeenCalledTimes(1);
    });

    jest.advanceTimersByTime(10000);

    await waitFor(() => {
      expect(api.get).toHaveBeenCalledTimes(2);
    });
  });

  test("handles api error without crashing", async () => {
    api.get.mockRejectedValue(new Error("Network error"));

    render(<Dashboard />);

    await waitFor(() => {
      expect(console.log).toHaveBeenCalled();
    });

    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });
});
