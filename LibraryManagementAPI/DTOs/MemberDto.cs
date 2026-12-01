namespace LibraryManagementAPI.DTOs
{
    public class MemberDto
    {
        public string FullName { get; set; } = string.Empty;

        public string Email { get; set; } = string.Empty;

        public string Phone { get; set; } = string.Empty;

        public string Address { get; set; } = string.Empty;

        public DateTime MembershipDate { get; set; }
        public int MemberId { get; set; }

        public bool IsActive { get; set; }
    }
}