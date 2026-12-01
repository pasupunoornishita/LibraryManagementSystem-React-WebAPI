using LibraryManagementAPI.DTOs;
using LibraryManagementAPI.Interfaces;
using LibraryManagementAPI.Models;

namespace LibraryManagementAPI.Services
{
    public class PublisherService : IPublisherService
    {
        private readonly IPublisherRepository _repository;

        public PublisherService(IPublisherRepository repository)
        {
            _repository = repository;
        }

        public async Task<IEnumerable<Publisher>> GetAllAsync()
        {
            return await _repository.GetAllAsync();
        }

        public async Task<Publisher?> GetByIdAsync(int id)
        {
            return await _repository.GetByIdAsync(id);
        }

        public async Task AddAsync(PublisherDto dto)
        {
            Publisher publisher = new Publisher
            {
                PublisherName = dto.PublisherName
            };

            await _repository.AddAsync(publisher);
            await _repository.SaveAsync();
        }

        public async Task UpdateAsync(int id, PublisherDto dto)
        {
            var publisher = await _repository.GetByIdAsync(id);

            if (publisher == null)
                return;

            publisher.PublisherName = dto.PublisherName;

            await _repository.UpdateAsync(publisher);
            await _repository.SaveAsync();
        }

        public async Task DeleteAsync(int id)
        {
            var publisher = await _repository.GetByIdAsync(id);

            if (publisher == null)
                return;

            await _repository.DeleteAsync(publisher);
            await _repository.SaveAsync();
        }
    }
}