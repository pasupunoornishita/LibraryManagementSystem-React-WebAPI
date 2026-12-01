import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import AddBook from "../pages/Books/AddBook";
import api from "../services/api";

const mockNavigate = jest.fn();

jest.mock("../services/api", () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
    post: jest.fn(),
  },
}));

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
}));

describe("AddBook", () => {
  beforeEach(() => {
    window.alert = jest.fn();
    jest.spyOn(console, "error").mockImplementation(() => {});

    api.get.mockImplementation((url) => {
      if (url === "/Categories") {
        return Promise.resolve({
          data: [{ categoryId: 1, categoryName: "Fiction" }],
        });
      }
      if (url === "/Authors") {
        return Promise.resolve({
          data: [{ authorId: 1, authorName: "Author A" }],
        });
      }
      if (url === "/Publishers") {
        return Promise.resolve({
          data: [{ publisherId: 1, publisherName: "Publisher A" }],
        });
      }
      return Promise.resolve({ data: [] });
    });
  });

  afterEach(() => {
    console.error.mockRestore();
  });

  test("loads dropdowns and saves a book", async () => {
    const user = userEvent.setup();
    api.post.mockResolvedValue({});

    render(
      <MemoryRouter>
        <AddBook />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText("Fiction")).toBeInTheDocument();
    });

    await user.type(screen.getByPlaceholderText("ISBN"), "123");
    await user.type(screen.getByPlaceholderText("Title"), "Clean Code");
    await user.type(screen.getByPlaceholderText("Price"), "100");
    await user.type(screen.getByPlaceholderText("Quantity"), "5");
    await user.type(screen.getByPlaceholderText("Shelf Number"), "A1");
    await user.selectOptions(screen.getByDisplayValue("Select Category"), "1");
    await user.selectOptions(screen.getByDisplayValue("Select Author"), "1");
    await user.selectOptions(screen.getByDisplayValue("Select Publisher"), "1");
    await user.click(screen.getByRole("button", { name: /Save/i }));

    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith("/Books", expect.any(Object));
      expect(window.alert).toHaveBeenCalledWith("Book Added Successfully");
      expect(mockNavigate).toHaveBeenCalledWith("/books");
    });
  });

  test("shows error alert when save fails", async () => {
    const user = userEvent.setup();
    api.post.mockRejectedValue(new Error("fail"));

    render(
      <MemoryRouter>
        <AddBook />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText("Fiction")).toBeInTheDocument();
    });

    await user.click(screen.getByRole("button", { name: /Save/i }));

    await waitFor(() => {
      expect(window.alert).toHaveBeenCalledWith("Error adding book");
    });
  });

  test("navigates back when Back is clicked", async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <AddBook />
      </MemoryRouter>
    );

    await user.click(screen.getByRole("button", { name: /Back/i }));
    expect(mockNavigate).toHaveBeenCalledWith("/Books");
  });

  test("handles dropdown load error", async () => {
    api.get.mockRejectedValue(new Error("dropdown fail"));

    render(
      <MemoryRouter>
        <AddBook />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(console.error).toHaveBeenCalled();
    });
  });
});
