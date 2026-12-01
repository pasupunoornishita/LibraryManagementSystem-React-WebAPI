namespace LibraryManagementAPI.DTOs
{
    public class ReservationDto
    {
        public int BookId { get; set; }

        public int MemberId { get; set; }

        public DateTime ReservationDate { get; set; }
    }
}