using LibraryManagementAPI.DTOs;
using LibraryManagementAPI.Models;

namespace LibraryManagementAPI.Interfaces
{
    public interface IBookIssueService
    {
        Task<IEnumerable<BookIssue>> GetAllAsync();

        Task<IEnumerable<BookIssue>> GetFineHistoryAsync();

        Task PayFineAsync(int issueId);

        Task BookIssueAsync(BookIssueDto dto);

        Task ReturnBookAsync(int issueId, ReturnBookDto dto);
    }
}