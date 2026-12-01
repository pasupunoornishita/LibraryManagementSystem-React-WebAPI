namespace LibraryManagementAPI.DTOs
{
    public class BookIssueDto
    {
        public int BookId { get; set; }

        public int MemberId { get; set; }

        public DateTime IssueDate { get; set; }

        public DateTime DueDate { get; set; }
    }
}