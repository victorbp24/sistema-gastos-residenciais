public class UserDto
{
    public string Id { get; set; } = string.Empty;

    public string Name { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;


    public int TotalPersons { get; set; } = 0;

    public int TotalTransactions { get; set; } = 0;

    public int TotalCategories { get; set; } = 0;
}