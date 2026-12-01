using LibraryManagementAPI.Data;
using LibraryManagementAPI.Interfaces;
using LibraryManagementAPI.Models;
using Microsoft.EntityFrameworkCore;

namespace LibraryManagementAPI.Repositories
{
    public class BookIssueRepository : IBookIssueRepository
    {
        private readonly LibraryDbContext context;

        public BookIssueRepository(LibraryDbContext context)
        {
            this.context = context;
        }

        public async Task<IEnumerable<BookIssue>> GetAllAsync()
        {
            return await context.BookIssues
                .Include(x => x.Book)
                .Include(x => x.Member)
                .ToListAsync();
        }

        public async Task<IEnumerable<BookIssue>> GetFineHistoryAsync()
        {
            return await context.BookIssues
                .Include(x => x.Book)
                .Include(x => x.Member)
                .Where(x => x.FineAmount > 0)
                .ToListAsync();
        }

        public async Task<BookIssue?> GetByIdAsync(int id)
        {
            return await context.BookIssues
                .Include(x => x.Book)
                .Include(x => x.Member)
                .FirstOrDefaultAsync(x => x.IssueId == id);
        }

        public async Task<BookIssue?> GetIssueAsync(int id)
        {
            return await context.BookIssues
                .Include(x => x.Book)
                .Include(x => x.Member)
                .FirstOrDefaultAsync(x => x.IssueId == id);
        }
        public async Task AddAsync(BookIssue bookIssue)
        {
            await context.BookIssues.AddAsync(bookIssue);
        }

        public async Task SaveAsync()
        {
            await context.SaveChangesAsync();
        }
    }
}