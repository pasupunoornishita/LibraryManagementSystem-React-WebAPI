using LibraryManagementAPI.Models;

namespace LibraryManagementAPI.Interfaces
{
    public interface IAuthRepository
    {
        Task<User?> GetUserByEmailAsync(string email);

        Task RegisterAsync(User user);

        Task SaveChangesAsync();
    }
}