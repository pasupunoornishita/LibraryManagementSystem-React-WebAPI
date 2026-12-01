using LibraryManagementAPI.Models;

namespace LibraryManagementAPI.Interfaces
{
    public interface IJwtService
    {
        string GenerateToken(User user);
    }
}