using LibraryManagementAPI.DTOs;
using LibraryManagementAPI.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace LibraryManagementAPI.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/[controller]")]
    public class ReservationsController : ControllerBase
    {
        private readonly IReservationService service;

        public ReservationsController(IReservationService service)
        {
            this.service = service;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            return Ok(await service.GetAllAsync());
        }

        [HttpPost]
        public async Task<IActionResult> ReserveBook(ReservationDto dto)
        {
            await service.ReserveBookAsync(dto);
            return Ok("Book Reserved Successfully");
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> CancelReservation(int id)
        {
            await service.CancelReservationAsync(id);
            return Ok("Reservation Cancelled Successfully");
        }
    }
}
