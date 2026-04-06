public class UpdatePersonDto : IPersonDto
{
    public string Name { get; set; } = string.Empty;
    public int Age { get; set; }
}