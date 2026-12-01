using System.ComponentModel.DataAnnotations;

namespace LibraryManagementAPI.Models
{
    public class Publisher
    {
        [Key]
        public int PublisherId { get; set; }

        [Required]
        public string PublisherName { get; set; } = string.Empty;

        public ICollection<Book>? Books { get; set; }
    }
}