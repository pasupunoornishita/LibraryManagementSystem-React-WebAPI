using LibraryManagementAPI.DTOs;
using LibraryManagementAPI.Models;

namespace LibraryManagementAPI.Interfaces
{
    public interface IAuthorService
    {
        Task<IEnumerable<Author>> GetAllAsync();

        Task<Author?> GetByIdAsync(int id);

        Task AddAsync(AuthorDto dto);

        Task UpdateAsync(int id, AuthorDto dto);

        Task DeleteAsync(int id);
    }
}