namespace LibraryManagementAPI.DTOs
{
    public class RecentIssueDto
    {
        public string BookTitle { get; set; } = string.Empty;

        public string MemberName { get; set; } = string.Empty;

        public DateTime IssueDate { get; set; }

        public string Status { get; set; } = string.Empty;
    }
}