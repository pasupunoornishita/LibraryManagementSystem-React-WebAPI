using LibraryManagementAPI.Models;

namespace LibraryManagementAPI.Interfaces
{
    public interface IReservationRepository
    {
        Task<IEnumerable<Reservation>> GetAllAsync();

        Task AddAsync(Reservation reservation);

        Task<Reservation?> GetByIdAsync(int id);
        Task<Reservation?> GetFirstPendingReservationAsync(int bookId);

        Task SaveAsync();
    }
}