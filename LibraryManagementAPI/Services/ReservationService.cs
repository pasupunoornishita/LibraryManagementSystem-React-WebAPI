using LibraryManagementAPI.Data;
using LibraryManagementAPI.DTOs;
using LibraryManagementAPI.Interfaces;
using LibraryManagementAPI.Models;

namespace LibraryManagementAPI.Services
{
    public class ReservationService : IReservationService
    {
        private readonly LibraryDbContext context;
        private readonly IReservationRepository repository;

        public ReservationService(
            LibraryDbContext context,
            IReservationRepository repository)
        {
            this.context = context;
            this.repository = repository;
        }

        public async Task<IEnumerable<Reservation>> GetAllAsync()
        {
            return await repository.GetAllAsync();
        }

        public async Task ReserveBookAsync(ReservationDto dto)
        {
            var book = await context.Books.FindAsync(dto.BookId);

            if (book == null)
                throw new Exception("Book not found.");

            Reservation reservation = new Reservation
            {
                BookId = dto.BookId,
                MemberId = dto.MemberId,
                ReservationDate = dto.ReservationDate,
                Status = "Pending"
            };

            await repository.AddAsync(reservation);

            await repository.SaveAsync();
        }

        public async Task CancelReservationAsync(int id)
        {
            var reservation = await repository.GetByIdAsync(id);

            if (reservation == null)
                throw new Exception("Reservation not found.");

            context.Reservations.Remove(reservation);

            await repository.SaveAsync();
        }
    }
}