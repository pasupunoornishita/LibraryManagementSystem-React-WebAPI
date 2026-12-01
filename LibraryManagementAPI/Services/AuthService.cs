using BCrypt.Net;
using LibraryManagementAPI.DTOs;
using LibraryManagementAPI.Interfaces;
using LibraryManagementAPI.Models;

namespace LibraryManagementAPI.Services
{
    public class AuthService : IAuthService
    {
        private readonly IAuthRepository _repository;

        private readonly IJwtService _jwt;

        public AuthService(
            IAuthRepository repository,
            IJwtService jwt)
        {
            _repository = repository;
            _jwt = jwt;
        }

        public async Task RegisterAsync(RegisterDto dto)
        {
            var user = new User
            {
                Username = dto.Username,
                Email = dto.Email,
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.Password),
                Role = dto.Role
            };

            await _repository.RegisterAsync(user);

            await _repository.SaveChangesAsync();
        }

        public async Task<AuthResponseDto?> LoginAsync(LoginDto dto)
        {
            var user = await _repository.GetUserByEmailAsync(dto.Email);

            if (user == null)
                return null;

            bool verified =
                BCrypt.Net.BCrypt.Verify(
                    dto.Password,
                    user.PasswordHash);

            if (!verified)
                return null;

            return new AuthResponseDto
            {
                Username = user.Username,
                Role = string.IsNullOrWhiteSpace(user.Role) ? "Member" : user.Role.Trim(),
                Token = _jwt.GenerateToken(user)
            };
        }
    }
}