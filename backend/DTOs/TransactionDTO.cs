public class TransactionDto : ITransactionDto
{
    public Guid Id { get; set; }

    public string Description { get; set; } = null!;
    public decimal Amount { get; set; }
    public string TransactionType { get; set; } = null!;
    public Guid PersonId { get; set; }
    public Guid CategoryId { get; set; }

    public string personName { get; set; } = null!;
    public string categoryName { get; set; } = null!;

}