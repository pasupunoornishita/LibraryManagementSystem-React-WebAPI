using LibraryManagementAPI.Data;
using LibraryManagementAPI.Interfaces;
using LibraryManagementAPI.Models;
using Microsoft.EntityFrameworkCore;

namespace LibraryManagementAPI.Repository
{
    public class ReservationRepository : IReservationRepository
    {
        private readonly LibraryDbContext context;

        public ReservationRepository(LibraryDbContext context)
        {
            this.context = context;
        }

        public async Task<IEnumerable<Reservation>> GetAllAsync()
        {
            return await context.Reservations
                .Include(x => x.Book)
                .Include(x => x.Member)
                .ToListAsync();
        }

        public async Task<Reservation?> GetByIdAsync(int id)
        {
            return await context.Reservations.FindAsync(id);
        }

        public async Task<Reservation?> GetFirstPendingReservationAsync(int bookId)
        {
            return await context.Reservations
                .Include(r => r.Member)
                .Include(r => r.Book)
                .Where(r => r.BookId == bookId &&
                            r.Status == "Pending")
                .OrderBy(r => r.ReservationDate)
                .FirstOrDefaultAsync();
        }


        public async Task AddAsync(Reservation reservation)
        {
            await context.Reservations.AddAsync(reservation);
        }

        public async Task SaveAsync()
        {
            await context.SaveChangesAsync();
        }
    }
}