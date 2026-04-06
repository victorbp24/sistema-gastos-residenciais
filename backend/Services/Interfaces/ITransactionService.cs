
/*
Abstração por meio de interfaces para o serviço de transações,
 permitindo uma implementação flexível e testável.
*/
public interface ITransactionService
{
    Task<ApiResponse<List<TransactionDto>>> GetAllAsync(Guid userId);
    Task<ApiResponse<TransactionDto?>> GetByIdAsync(Guid userId, Guid transactionId);
    Task<ApiResponse<TransactionDto?>> CreateAsync(Guid userId, CreateTransactionDto transactionDto);
    Task<ApiResponse<TransactionDto?>> UpdateAsync(Guid userId, Guid transactionId, UpdateTransactionDto transactionDto);
    Task<ApiResponse<string>> DeleteAsync(Guid userId, Guid transactionId);
}