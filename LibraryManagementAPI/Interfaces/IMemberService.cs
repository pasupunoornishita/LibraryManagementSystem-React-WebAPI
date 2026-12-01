using LibraryManagementAPI.DTOs;
using LibraryManagementAPI.Models;

namespace LibraryManagementAPI.Interfaces
{
    public interface IMemberService
    {
        Task<IEnumerable<Member>> GetAllAsync();

        Task<Member?> GetByIdAsync(int id);

        Task AddAsync(MemberDto dto);

        Task UpdateAsync(int id, MemberDto dto);

        Task DeleteAsync(int id);
    }
}