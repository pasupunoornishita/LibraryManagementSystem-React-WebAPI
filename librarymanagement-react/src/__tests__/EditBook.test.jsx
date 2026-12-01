import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import EditBook from "../pages/Books/EditBook";
import api from "../services/api";

const mockNavigate = jest.fn();

jest.mock("../services/api", () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
    put: jest.fn(),
  },
}));

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
}));

describe("EditBook", () => {
  beforeEach(() => {
    window.alert = jest.fn();
    jest.spyOn(console, "error").mockImplementation(() => {});

    api.get.mockResolvedValue({
      data: {
        isbn: "111",
        title: "Old Title",
        price: 50,
        quantity: 2,
        shelfNumber: "B2",
        categoryId: 1,
        authorId: 1,
        publisherId: 1,
      },
    });
  });

  afterEach(() => {
    console.error.mockRestore();
  });

  const renderEditBook = () =>
    render(
      <MemoryRouter initialEntries={["/books/edit/5"]}>
        <Routes>
          <Route path="/books/edit/:id" element={<EditBook />} />
        </Routes>
      </MemoryRouter>
    );

  test("loads book and updates successfully", async () => {
    const user = userEvent.setup();
    api.put.mockResolvedValue({});

    renderEditBook();

    await waitFor(() => {
      expect(screen.getByDisplayValue("Old Title")).toBeInTheDocument();
    });

    await user.clear(screen.getByDisplayValue("Old Title"));
    await user.type(screen.getByDisplayValue(""), "New Title");
    await user.click(screen.getByRole("button", { name: /Update/i }));

    await waitFor(() => {
      expect(api.put).toHaveBeenCalledWith("/Books/5", expect.any(Object));
      expect(window.alert).toHaveBeenCalledWith("Book Updated Successfully");
      expect(mockNavigate).toHaveBeenCalledWith("/books");
    });
  });

  test("shows error alert when update fails", async () => {
    const user = userEvent.setup();
    api.put.mockRejectedValue(new Error("fail"));

    renderEditBook();

    await waitFor(() => {
      expect(screen.getByDisplayValue("Old Title")).toBeInTheDocument();
    });

    await user.click(screen.getByRole("button", { name: /Update/i }));

    await waitFor(() => {
      expect(window.alert).toHaveBeenCalledWith("Error updating book");
    });
  });

  test("handles load book error", async () => {
    api.get.mockRejectedValue(new Error("load fail"));

    renderEditBook();

    await waitFor(() => {
      expect(console.error).toHaveBeenCalled();
    });
  });

  test("navigates back when Back is clicked", async () => {
    const user = userEvent.setup();

    renderEditBook();

    await waitFor(() => {
      expect(screen.getByDisplayValue("Old Title")).toBeInTheDocument();
    });

    await user.click(screen.getByRole("button", { name: /Back/i }));
    expect(mockNavigate).toHaveBeenCalledWith("/Books");
  });
});
