using LibraryManagementAPI.DTOs;
using LibraryManagementAPI.Models;

namespace LibraryManagementAPI.Interfaces
{
    public interface IPublisherService
    {
        Task<IEnumerable<Publisher>> GetAllAsync();

        Task<Publisher?> GetByIdAsync(int id);

        Task AddAsync(PublisherDto dto);

        Task UpdateAsync(int id, PublisherDto dto);

        Task DeleteAsync(int id);
    }
}