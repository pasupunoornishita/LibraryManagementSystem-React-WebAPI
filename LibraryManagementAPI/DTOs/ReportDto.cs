namespace LibraryManagementAPI.DTOs.Reports
{
    public class ReportDto
    {
        public int TotalBooks { get; set; }

        public int TotalMembers { get; set; }

        public int IssuedBooks { get; set; }

        public int ReturnedBooks { get; set; }

        public int OverdueBooks { get; set; }

        public decimal FineCollected { get; set; }
    }
}