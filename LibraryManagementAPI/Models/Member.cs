using System.ComponentModel.DataAnnotations;

namespace LibraryManagementAPI.Models
{
    public class Member
    {
        [Key]
        public int MemberId { get; set; }

        [Required]
        public string MemberCode { get; set; } = string.Empty;

        [Required]
        public string FullName { get; set; } = string.Empty;

        public string Email { get; set; } = string.Empty;

        public string Phone { get; set; } = string.Empty;

        public string Address { get; set; } = string.Empty;

        public DateTime MembershipDate { get; set; }

        public bool IsActive { get; set; } = true;

        public ICollection<BookIssue>? BookIssues { get; set; }
    }
}