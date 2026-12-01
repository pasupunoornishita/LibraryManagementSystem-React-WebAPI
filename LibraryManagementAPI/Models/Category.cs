using System.ComponentModel.DataAnnotations;

namespace LibraryManagementAPI.Models
{
    public class Category
    {
        [Key]
        public int CategoryId { get; set; }

        [Required]
        public string CategoryName { get; set; } = string.Empty;

        public ICollection<Book>? Books { get; set; }
    }
}