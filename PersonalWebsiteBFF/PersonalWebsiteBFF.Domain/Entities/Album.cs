namespace PersonalWebsiteBFF.Domain.Entities
{
    public class Album
    {
        public int Id { get; set; }
        public required string Title { get; set; } = string.Empty;
        public ICollection<Photo> Photos { get; set; } = [];
    }
}
