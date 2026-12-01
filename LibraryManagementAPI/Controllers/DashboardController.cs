using LibraryManagementAPI.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace LibraryManagementAPI.Controllers
{
    [Authorize] // any logged-in user (Admin or Member)
    [ApiController]
    [Route("api/[controller]")]
    public class DashboardController : ControllerBase
    {
        private readonly IDashboardService service;

        public DashboardController(IDashboardService service)
        {
            this.service = service;
        }

        [HttpGet]
        public async Task<IActionResult> GetDashboard()
        {
            return Ok(await service.GetDashboardAsync());
        }

        [HttpGet("Details")]
        public async Task<IActionResult> GetDashboardDetails()
        {
            return Ok(await service.GetDashboardDetails());
        }
    }
}
