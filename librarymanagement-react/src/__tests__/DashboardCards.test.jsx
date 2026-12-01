import { render, screen } from "@testing-library/react";
import DashboardCards from "../components/DashboardCards";

describe("DashboardCards", () => {
  const mockDashboard = {
    totalBooks: 5,
    totalMembers: 5,
    booksIssued: 2,
    availableBooks: 63,
    overdueBooks: 2,
    totalFineCollected: 10,
  };

  test("shows message when dashboard data is missing", () => {
    render(<DashboardCards dashboard={undefined} />);
    expect(screen.getByText(/Dashboard data is undefined/i)).toBeInTheDocument();
  });

  test("renders all dashboard cards with titles and values", () => {
    const { container } = render(
      <DashboardCards dashboard={mockDashboard} />
    );

    const cards = container.querySelectorAll(".card-body");

    expect(cards).toHaveLength(6);

    const expectedCards = [
      { title: "📚 Total Books", value: "5" },
      { title: "👥 Members", value: "5" },
      { title: "📖 Books Issued", value: "2" },
      { title: "✅ Available Books", value: "63" },
      { title: "⚠ Overdue", value: "2" },
      { title: "💰 Fine Collected", value: "10" },
    ];

    console.log("\n===== DashboardCards Output =====");

    expectedCards.forEach((card, index) => {
      expect(cards[index]).toHaveTextContent(card.title);
      expect(cards[index]).toHaveTextContent(card.value);

      console.log(card.title);
      console.log(card.value);
    });

    console.log("=================================\n");
  });
});
