using LibraryManagementAPI.DTOs;
using LibraryManagementAPI.Models;

namespace LibraryManagementAPI.Interfaces
{
    public interface ICategoryService
    {
        Task<IEnumerable<Category>> GetAllAsync();

        Task<Category?> GetByIdAsync(int id);

        Task AddAsync(CategoryDto dto);

        Task UpdateAsync(int id, CategoryDto dto);

        Task DeleteAsync(int id);
    }
}