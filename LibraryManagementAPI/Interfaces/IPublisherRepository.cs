using LibraryManagementAPI.Models;

namespace LibraryManagementAPI.Interfaces
{
    public interface IPublisherRepository
    {
        Task<IEnumerable<Publisher>> GetAllAsync();

        Task<Publisher?> GetByIdAsync(int id);

        Task AddAsync(Publisher publisher);

        Task UpdateAsync(Publisher publisher);

        Task DeleteAsync(Publisher publisher);

        Task SaveAsync();
    }
}