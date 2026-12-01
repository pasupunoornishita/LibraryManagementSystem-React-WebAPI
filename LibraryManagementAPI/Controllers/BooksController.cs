using LibraryManagementAPI.DTOs;
using LibraryManagementAPI.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace LibraryManagementAPI.Controllers
{
    [Authorize] // any logged-in user (Admin or Member)
    [ApiController]
    [Route("api/[controller]")]
    public class BooksController : ControllerBase
    {
        private readonly IBookService _service;

        public BooksController(IBookService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<IActionResult> GetBooks()
        {
            return Ok(await _service.GetAllAsync());
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetBook(int id)
        {
            var book = await _service.GetByIdAsync(id);

            if (book == null)
                return NotFound();

            return Ok(book);
        }

        [HttpPost]
        public async Task<IActionResult> AddBook(BookDto dto)
        {
            await _service.AddAsync(dto);
            return Ok("Book Added Successfully");
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateBook(int id, BookDto dto)
        {
            await _service.UpdateAsync(id, dto);
            return Ok("Book Updated Successfully");
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteBook(int id)
        {
            await _service.DeleteAsync(id);
            return Ok("Book Deleted Successfully");
        }
    }
}
