using LibraryManagementAPI.DTOs;
using LibraryManagementAPI.Interfaces;
using LibraryManagementAPI.Models;

namespace LibraryManagementAPI.Services
{
    public class AuthorService : IAuthorService
    {
        private readonly IAuthorRepository _repository;

        public AuthorService(IAuthorRepository repository)
        {
            _repository = repository;
        }

        public async Task<IEnumerable<Author>> GetAllAsync()
        {
            return await _repository.GetAllAsync();
        }

        public async Task<Author?> GetByIdAsync(int id)
        {
            return await _repository.GetByIdAsync(id);
        }

        public async Task AddAsync(AuthorDto dto)
        {
            Author author = new Author
            {
                AuthorName = dto.AuthorName
            };

            await _repository.AddAsync(author);
            await _repository.SaveAsync();
        }

        public async Task UpdateAsync(int id, AuthorDto dto)
        {
            var author = await _repository.GetByIdAsync(id);

            if (author == null)
                return;

            author.AuthorName = dto.AuthorName;

            await _repository.UpdateAsync(author);
            await _repository.SaveAsync();
        }

        public async Task DeleteAsync(int id)
        {
            var author = await _repository.GetByIdAsync(id);

            if (author == null)
                return;

            await _repository.DeleteAsync(author);
            await _repository.SaveAsync();
        }
    }
}