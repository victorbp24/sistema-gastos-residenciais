public class UpdateTransactionDto
{
    public Guid Id { get; set; }

    public string? Description { get; set; } = null!;
    public decimal? Amount { get; set; }
    public string? TransactionType { get; set; } = null!;
    public Guid? CategoryId { get; set; }

}