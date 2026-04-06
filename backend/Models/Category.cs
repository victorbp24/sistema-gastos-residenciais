public class Category
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public string Description { get; set; } = string.Empty;

    public PurposeType PurposeType { get; set; } = PurposeType.Ambas;

    public Guid UserId { get; set; }

    public User User { get; set; } = null!;

    public List<Transaction> Transactions { get; set; } = new List<Transaction>();
}