namespace LibraryManagementAPI.DTOs
{
    public class BookDto
    {
        public string ISBN { get; set; } = string.Empty;

        public string Title { get; set; } = string.Empty;

        public decimal Price { get; set; }

        public int Quantity { get; set; }

        public int AvailableCopies { get; set; }

        public string ShelfNumber { get; set; } = string.Empty;

        public int CategoryId { get; set; }

        public int AuthorId { get; set; }

        public int PublisherId { get; set; }
    }
}