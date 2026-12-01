using LibraryManagementAPI.DTOs;
using LibraryManagementAPI.Interfaces;
using LibraryManagementAPI.Models;

namespace LibraryManagementAPI.Services
{
    public class BookService : IBookService
    {
        private readonly IBookRepository _repository;

        public BookService(IBookRepository repository)
        {
            _repository = repository;
        }

        public async Task<IEnumerable<Book>> GetAllAsync()
        {
            return await _repository.GetAllAsync();
        }

        public async Task<Book?> GetByIdAsync(int id)
        {
            return await _repository.GetByIdAsync(id);
        }

        public async Task AddAsync(BookDto dto)
        {
            Book book = new Book
            {
                ISBN = dto.ISBN,
                Title = dto.Title,
                Price = dto.Price,
                Quantity = dto.Quantity,
                AvailableCopies = dto.Quantity,
                ShelfNumber = dto.ShelfNumber,
                CategoryId = dto.CategoryId,
                AuthorId = dto.AuthorId,
                PublisherId = dto.PublisherId
            };

            await _repository.AddAsync(book);
            await _repository.SaveAsync();
        }

        public async Task UpdateAsync(int id, BookDto dto)
        {
            var book = await _repository.GetByIdAsync(id);

            if (book == null)
                return;

            book.ISBN = dto.ISBN;
            book.Title = dto.Title;
            book.Price = dto.Price;
            book.Quantity = dto.Quantity;
            book.AvailableCopies = dto.AvailableCopies;
            book.ShelfNumber = dto.ShelfNumber;
            book.CategoryId = dto.CategoryId;
            book.AuthorId = dto.AuthorId;
            book.PublisherId = dto.PublisherId;

            await _repository.UpdateAsync(book);
            await _repository.SaveAsync();
        }

        public async Task DeleteAsync(int id)
        {
            var book = await _repository.GetByIdAsync(id);

            if (book == null)
                return;

            await _repository.DeleteAsync(book);
            await _repository.SaveAsync();
        }
    }
}