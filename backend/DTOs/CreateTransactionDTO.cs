public class CreateTransactionDto
{
    public string Description { get; set; } = null!;
    public decimal Amount { get; set; }
    public string TransactionType { get; set; } = null!;
    public Guid PersonId { get; set; }
    public Guid CategoryId { get; set; }
}