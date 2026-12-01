using LibraryManagementAPI.DTOs.Reports;

namespace LibraryManagementAPI.Interfaces.Services
{
    public interface IReportService
    {
        Task<ReportDto> GetSummaryReport();

        Task<List<MonthlyIssueReportDto>> GetMonthlyReport();
    }
}