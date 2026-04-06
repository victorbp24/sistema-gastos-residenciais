public class Transaction
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public string Description { get; set; } = string.Empty;

    public decimal Amount { get; set; }

    public TransactionType TransactionType { get; set; } = TransactionType.Receita;

    public Guid CategoryId { get; set; }

    public Category Category { get; set; } = null!;

    public Guid UserId { get; set; }

    public User User { get; set; } = null!;

    public Person Person { get; set; } = null!;

    public Guid PersonId { get; set; }




}