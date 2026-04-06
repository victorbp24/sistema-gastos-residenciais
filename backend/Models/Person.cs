public class Person
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public string Name { get; set; } = string.Empty;

    public int Age { get; set; } = 0;

    public Guid UserId { get; set; }

    public User User { get; set; } = null!;

    public List<Transaction> Transactions { get; set; } = new List<Transaction>();



}