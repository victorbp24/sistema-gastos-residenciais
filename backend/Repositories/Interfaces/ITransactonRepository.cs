
/*
    Uso de Abstração por meio de interfaces para o repositório de
     transações, permitindo uma implementação flexível e testável.
*/
public interface ITransactionRepository
{
    Task<List<Transaction>> GetAllAsync(Guid userId);
    Task<Transaction?> GetByIdAsync(Guid userId, Guid transactionId);
    Task<Transaction?> CreateAsync(Guid userId, Transaction transaction);
    Task<Transaction?> UpdateAsync(Guid userId, Transaction transaction);
    Task DeleteAsync(Guid userId, Guid transactionId);
}