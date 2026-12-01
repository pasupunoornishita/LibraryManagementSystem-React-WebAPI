namespace LibraryManagementAPI.DTOs.Reports
{
    public class MonthlyIssueReportDto
    {
        public string Month { get; set; } = string.Empty;

        public int TotalIssues { get; set; }
    }
}