using LibraryManagementAPI.Data;
using LibraryManagementAPI.DTOs;
using LibraryManagementAPI.Interfaces;
using LibraryManagementAPI.Models;

namespace LibraryManagementAPI.Services
{
    public class BookIssueService : IBookIssueService
    {
        private readonly LibraryDbContext context;
        private readonly IBookIssueRepository repository;
        private readonly IReservationRepository reservationRepository;

        public BookIssueService(
            LibraryDbContext context,
            IBookIssueRepository repository,
            IReservationRepository reservationRepository)
        {
            this.context = context;
            this.repository = repository;
            this.reservationRepository = reservationRepository;
        }

        public async Task<IEnumerable<BookIssue>> GetAllAsync()
        {
            return await repository.GetAllAsync();
        }

        public async Task<IEnumerable<BookIssue>> GetFineHistoryAsync()
        {
            return await repository.GetFineHistoryAsync();
        }

        public async Task BookIssueAsync(BookIssueDto dto)
        {
            var book = await context.Books.FindAsync(dto.BookId);

            if (book == null)
                throw new Exception("Book not found.");

            if (book.AvailableCopies <= 0)
                throw new Exception("Book is not available.");

            book.AvailableCopies--;

            BookIssue issue = new BookIssue
            {
                BookId = dto.BookId,
                MemberId = dto.MemberId,
                IssueDate = dto.IssueDate,
                DueDate = dto.DueDate,
                IsReturned = false,
                FineAmount = 0m
            };

            await repository.AddAsync(issue);

            await repository.SaveAsync();
        }

        public async Task PayFineAsync(int issueId)
        {
            var issue = await repository.GetIssueAsync(issueId);

            if (issue == null)
                throw new Exception("Issue not found.");

            issue.IsFinePaid = true;

            await repository.SaveAsync();
        }

        public async Task ReturnBookAsync(int issueId, ReturnBookDto dto)
        {
            var issue = await repository.GetByIdAsync(issueId);

            if (issue == null)
                throw new Exception("Issue record not found.");

            if (issue.IsReturned)
                throw new Exception("Book already returned.");

            issue.ReturnDate = dto.ReturnDate;
            issue.IsReturned = true;
            issue.Status = "Returned";

            int lateDays = (dto.ReturnDate.Date - issue.DueDate.Date).Days;

            issue.FineAmount = lateDays > 0
                ? lateDays * 10m
                : 0m;

            var book = await context.Books.FindAsync(issue.BookId);

            if (book != null)
            {
                book.AvailableCopies++;

                var reservation =
                    await reservationRepository
                    .GetFirstPendingReservationAsync(book.BookId);

                if (reservation != null)
                {
                    BookIssue newIssue = new BookIssue
                    {
                        BookId = reservation.BookId,
                        MemberId = reservation.MemberId,
                        IssueDate = DateTime.Now,
                        DueDate = DateTime.Now.AddDays(15),
                        IsReturned = false,
                        Status = "Issued",
                        FineAmount = 0
                    };

                    await repository.AddAsync(newIssue);

                    reservation.Status = "Completed";

                    book.AvailableCopies--;
                }
            }

            await repository.SaveAsync();
        }
    }
}