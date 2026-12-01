using LibraryManagementAPI.Interfaces.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace LibraryManagementAPI.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/[controller]")]
    public class ReportsController : ControllerBase
    {
        private readonly IReportService _reportService;

        public ReportsController(IReportService reportService)
        {
            _reportService = reportService;
        }

        [HttpGet("Summary")]
        public async Task<IActionResult> GetSummary()
        {
            return Ok(await _reportService.GetSummaryReport());
        }

        [HttpGet("Monthly")]
        public async Task<IActionResult> GetMonthly()
        {
            return Ok(await _reportService.GetMonthlyReport());
        }
    }
}
