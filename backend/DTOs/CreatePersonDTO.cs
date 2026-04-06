public class CreatePersonDto : IPersonDto
{
    public string Name { get; set; } = string.Empty;
    public int Age { get; set; } = 0;
}