using LibraryManagementAPI.Data;
using LibraryManagementAPI.DTOs.Reports;
using LibraryManagementAPI.Interfaces.Services;
using Microsoft.EntityFrameworkCore;

namespace LibraryManagementAPI.Services
{
    public class ReportService : IReportService
    {
        private readonly LibraryDbContext _context;

        public ReportService(LibraryDbContext context)
        {
            _context = context;
        }

        public async Task<ReportDto> GetSummaryReport()
        {
            return new ReportDto
            {
                TotalBooks = await _context.Books.CountAsync(),

                TotalMembers = await _context.Members.CountAsync(),

                IssuedBooks = await _context.BookIssues
                    .CountAsync(x => !x.IsReturned),

                ReturnedBooks = await _context.BookIssues
                    .CountAsync(x => x.IsReturned),

                OverdueBooks = await _context.BookIssues
                    .CountAsync(x => !x.IsReturned &&
                        x.DueDate < DateTime.Now),

                FineCollected = await _context.BookIssues
                    .Where(x => x.IsFinePaid)
                    .SumAsync(x => (decimal?)x.FineAmount) ?? 0
            };
        }

        public async Task<List<MonthlyIssueReportDto>> GetMonthlyReport()
        {
            return await _context.BookIssues

                .GroupBy(x => new
                {
                    x.IssueDate.Year,
                    x.IssueDate.Month
                })

                .Select(g => new MonthlyIssueReportDto
                {
                    Month = g.Key.Month + "/" + g.Key.Year,

                    TotalIssues = g.Count()
                })

                .OrderBy(x => x.Month)

                .ToListAsync();
        }
    }
}