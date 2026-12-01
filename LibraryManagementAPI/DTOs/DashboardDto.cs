namespace LibraryManagementAPI.DTOs
{
    public class DashboardDto
    {
        public int TotalBooks { get; set; }

        public int TotalMembers { get; set; }

        public int BooksIssued { get; set; }

        public int AvailableBooks { get; set; }

        public int OverdueBooks { get; set; }

        public int ReturnedBooks { get; set; }

        public decimal TotalFineCollected { get; set; }
    }
}