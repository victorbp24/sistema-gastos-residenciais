public interface ITransactionDto
{
    Guid Id { get; set; }
    string Description { get; set; }
    decimal Amount { get; set; }
    string TransactionType { get; set; }
    Guid PersonId { get; set; }
    Guid CategoryId { get; set; }
}