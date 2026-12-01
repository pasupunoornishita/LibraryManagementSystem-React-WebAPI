using LibraryManagementAPI.DTOs;
using LibraryManagementAPI.Models;

namespace LibraryManagementAPI.Interfaces
{
    public interface IBookService
    {
        Task<IEnumerable<Book>> GetAllAsync();

        Task<Book?> GetByIdAsync(int id);

        Task AddAsync(BookDto dto);

        Task UpdateAsync(int id, BookDto dto);

        Task DeleteAsync(int id);
    }
}