using LibraryManagementAPI.Data;
using LibraryManagementAPI.DTOs;
using LibraryManagementAPI.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace LibraryManagementAPI.Services
{
    public class DashboardService : IDashboardService
    {
        private readonly LibraryDbContext context;

        public DashboardService(LibraryDbContext context)
        {
            this.context = context;
        }

        public async Task<DashboardDto> GetDashboardAsync()
        {
            DashboardDto dashboard = new DashboardDto();

            dashboard.TotalBooks =
                await context.Books.CountAsync();

            dashboard.TotalMembers =
                await context.Members.CountAsync();

            dashboard.BooksIssued =
                await context.BookIssues
                    .CountAsync(x => !x.IsReturned);

            dashboard.ReturnedBooks =
                await context.BookIssues
                    .CountAsync(x => x.IsReturned);

            dashboard.AvailableBooks =
                await context.Books
                    .SumAsync(x => x.AvailableCopies);

            dashboard.OverdueBooks =
                await context.BookIssues
                    .CountAsync(x =>
                        !x.IsReturned &&
                        x.DueDate < DateTime.Now);

            dashboard.TotalFineCollected =
                await context.BookIssues
                    .Where(x => x.IsFinePaid)
                    .SumAsync(x => x.FineAmount);

            return dashboard;
        }

        public async Task<DashboardDetailsDto> GetDashboardDetails()
        {
            DashboardDetailsDto dto = new DashboardDetailsDto();

            // Dashboard Statistics
            dto.Statistics = await GetDashboardAsync();

            // Recent Book Issues
            dto.RecentIssues = await context.BookIssues
                .Include(x => x.Book)
                .Include(x => x.Member)
                .OrderByDescending(x => x.IssueDate)
                .Take(5)
                .Select(x => new RecentIssueDto
                {
                    BookTitle = x.Book != null
                        ? x.Book.Title
                        : "",

                    MemberName = x.Member != null
                        ? x.Member.FullName
                        : "",

                    IssueDate = x.IssueDate,

                    Status = x.Status
                })
                .ToListAsync();

            // Top Borrowed Books
            dto.TopBooks = await context.BookIssues
                .Include(x => x.Book)
                .Where(x => x.Book != null)
                .GroupBy(x => x.Book!.Title)
                .Select(g => new TopBookDto
                {
                    Title = g.Key,
                    TotalIssued = g.Count()
                })
                .OrderByDescending(x => x.TotalIssued)
                .Take(5)
                .ToListAsync();

            // Recent Members
            dto.RecentMembers = await context.Members
                .OrderByDescending(x => x.MemberId)
                .Take(5)
                .Select(x => new MemberDto
                {
                    MemberId = x.MemberId,
                    FullName = x.FullName,
                    Email = x.Email,
                    Phone = x.Phone,
                    Address = x.Address,
                    MembershipDate = x.MembershipDate,
                    IsActive = x.IsActive
                })
                .ToListAsync();

            return dto;
        }
    }
}