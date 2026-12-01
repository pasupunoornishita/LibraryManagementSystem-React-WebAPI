using LibraryManagementAPI.Models;
using Microsoft.EntityFrameworkCore;

namespace LibraryManagementAPI.Data
{
    public class LibraryDbContext : DbContext
    {
        public LibraryDbContext(DbContextOptions<LibraryDbContext> options)
            : base(options)
        {
        }

        public DbSet<User> Users => Set<User>();
        public DbSet<Book> Books => Set<Book>();
        public DbSet<Category> Categories => Set<Category>();
        public DbSet<Author> Authors => Set<Author>();
        public DbSet<Publisher> Publishers => Set<Publisher>();
        public DbSet<Member> Members => Set<Member>();
        public DbSet<BookIssue> BookIssues => Set<BookIssue>();
        public DbSet<Fine> Fines => Set<Fine>();
        public DbSet<Reservation> Reservations { get; set; }
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Book>()
                .Property(b => b.Price)
                .HasPrecision(18, 2);
            modelBuilder.Entity<Fine>()
                .Property(f => f.Amount)
                .HasPrecision(18, 2);
            modelBuilder.Entity<BookIssue>()
                .Property(bi => bi.FineAmount)
                .HasPrecision(18, 2);
            base.OnModelCreating(modelBuilder);
        }
    }
}