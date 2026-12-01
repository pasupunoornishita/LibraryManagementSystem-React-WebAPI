using System.ComponentModel.DataAnnotations;

namespace LibraryManagementAPI.Models
{
    public class Fine
    {
        [Key]
        public int FineId { get; set; }

        public int IssueId { get; set; }

        public int DaysOverdue { get; set; }

        public decimal Amount { get; set; }
    }
}