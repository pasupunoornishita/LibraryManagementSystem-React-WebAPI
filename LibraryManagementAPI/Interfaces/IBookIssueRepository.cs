using LibraryManagementAPI.Models;

namespace LibraryManagementAPI.Interfaces
{
    public interface IBookIssueRepository
    {
        Task<IEnumerable<BookIssue>> GetAllAsync();

        Task<IEnumerable<BookIssue>> GetFineHistoryAsync();

        Task<BookIssue?> GetIssueAsync(int id);

        Task<BookIssue?> GetByIdAsync(int id);

        Task AddAsync(BookIssue bookIssue);

        Task SaveAsync();
    }
}