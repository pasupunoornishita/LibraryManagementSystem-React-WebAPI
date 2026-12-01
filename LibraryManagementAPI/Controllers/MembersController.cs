using LibraryManagementAPI.DTOs;
using LibraryManagementAPI.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace LibraryManagementAPI.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/[controller]")]
    public class MembersController : ControllerBase
    {
        private readonly IMemberService service;

        public MembersController(IMemberService service)
        {
            this.service = service;
        }

        [HttpGet]
        public async Task<IActionResult> GetMembers()
        {
            return Ok(await service.GetAllAsync());
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetMember(int id)
        {
            var member = await service.GetByIdAsync(id);

            if (member == null)
                return NotFound();

            return Ok(member);
        }

        [HttpPost]
        public async Task<IActionResult> AddMember(MemberDto dto)
        {
            await service.AddAsync(dto);
            return Ok("Member Added Successfully");
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateMember(int id, MemberDto dto)
        {
            await service.UpdateAsync(id, dto);
            return Ok("Member Updated Successfully");
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteMember(int id)
        {
            await service.DeleteAsync(id);
            return Ok("Member Deleted Successfully");
        }
    }
}
