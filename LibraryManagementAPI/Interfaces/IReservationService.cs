using LibraryManagementAPI.DTOs;
using LibraryManagementAPI.Models;

namespace LibraryManagementAPI.Interfaces
{
    public interface IReservationService
    {
        Task<IEnumerable<Reservation>> GetAllAsync();

        Task ReserveBookAsync(ReservationDto dto);

        Task CancelReservationAsync(int id);
    }
}