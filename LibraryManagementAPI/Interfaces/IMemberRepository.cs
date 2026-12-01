using LibraryManagementAPI.Models;

namespace LibraryManagementAPI.Interfaces
{
    public interface IMemberRepository
    {
        Task<IEnumerable<Member>> GetAllAsync();

        Task<Member?> GetByIdAsync(int id);

        Task AddAsync(Member member);

        Task UpdateAsync(Member member);

        Task DeleteAsync(Member member);

        Task SaveAsync();
    }
}