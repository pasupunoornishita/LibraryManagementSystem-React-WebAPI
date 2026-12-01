using LibraryManagementAPI.DTOs;
using LibraryManagementAPI.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace LibraryManagementAPI.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/[controller]")]
    public class BookIssuesController : ControllerBase
    {
        private readonly IBookIssueService service;

        public BookIssuesController(IBookIssueService service)
        {
            this.service = service;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            return Ok(await service.GetAllAsync());
        }

        [HttpGet("FineHistory")]
        public async Task<IActionResult> FineHistory()
        {
            return Ok(await service.GetFineHistoryAsync());
        }

        [HttpPost("Issue")]
        public async Task<IActionResult> Issue(BookIssueDto dto)
        {
            await service.BookIssueAsync(dto);
            return Ok("Book Issued Successfully");
        }

        [HttpPut("Return/{id}")]
        public async Task<IActionResult> ReturnBook(int id, ReturnBookDto dto)
        {
            await service.ReturnBookAsync(id, dto);
            return Ok("Book Returned Successfully");
        }

        [HttpPut("PayFine/{id}")]
        public async Task<IActionResult> PayFine(int id)
        {
            await service.PayFineAsync(id);
            return Ok("Fine Paid Successfully");
        }
    }
}
