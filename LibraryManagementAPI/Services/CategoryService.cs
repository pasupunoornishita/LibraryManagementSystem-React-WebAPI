using LibraryManagementAPI.DTOs;
using LibraryManagementAPI.Interfaces;
using LibraryManagementAPI.Models;

namespace LibraryManagementAPI.Services
{
    public class CategoryService : ICategoryService
    {
        private readonly ICategoryRepository _repository;

        public CategoryService(ICategoryRepository repository)
        {
            _repository = repository;
        }

        public async Task<IEnumerable<Category>> GetAllAsync()
        {
            return await _repository.GetAllAsync();
        }

        public async Task<Category?> GetByIdAsync(int id)
        {
            return await _repository.GetByIdAsync(id);
        }

        public async Task AddAsync(CategoryDto dto)
        {
            Category category = new Category
            {
                CategoryName = dto.CategoryName
            };

            await _repository.AddAsync(category);
            await _repository.SaveAsync();
        }

        public async Task UpdateAsync(int id, CategoryDto dto)
        {
            var category = await _repository.GetByIdAsync(id);

            if (category == null)
                return;

            category.CategoryName = dto.CategoryName;

            await _repository.UpdateAsync(category);
            await _repository.SaveAsync();
        }

        public async Task DeleteAsync(int id)
        {
            var category = await _repository.GetByIdAsync(id);

            if (category == null)
                return;

            await _repository.DeleteAsync(category);
            await _repository.SaveAsync();
        }
    }
}