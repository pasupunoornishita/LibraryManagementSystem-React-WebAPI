using LibraryManagementAPI.DTOs;
using LibraryManagementAPI.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace LibraryManagementAPI.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/[controller]")]
    public class PublishersController : ControllerBase
    {
        private readonly IPublisherService _service;

        public PublishersController(IPublisherService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<IActionResult> GetPublishers()
        {
            return Ok(await _service.GetAllAsync());
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetPublisher(int id)
        {
            var publisher = await _service.GetByIdAsync(id);

            if (publisher == null)
                return NotFound();

            return Ok(publisher);
        }

        [HttpPost]
        public async Task<IActionResult> AddPublisher(PublisherDto dto)
        {
            await _service.AddAsync(dto);
            return Ok("Publisher Added Successfully");
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdatePublisher(int id, PublisherDto dto)
        {
            await _service.UpdateAsync(id, dto);
            return Ok("Publisher Updated Successfully");
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeletePublisher(int id)
        {
            await _service.DeleteAsync(id);
            return Ok("Publisher Deleted Successfully");
        }
    }
}
