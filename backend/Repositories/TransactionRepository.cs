
using Microsoft.EntityFrameworkCore;
/*
 Implementação do repositório de transações utilizando Entity Framework Core, 
 seguindo a interface ITransactionRepository para garantir a abstração
  e flexibilidade na implementação.
*/
public class TransactionRepository : ITransactionRepository
{
    private readonly AppDbContext _context;

    public TransactionRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<List<Transaction>> GetAllAsync(Guid userId)
    {
        return await _context.Transactions
            .Include(t => t.Person)
            .Include(t => t.Category)
            .Where(t => t.UserId == userId)
            .ToListAsync();
    }
    public async Task<Transaction?> GetByIdAsync(Guid userId, Guid transactionId)
    {
        return await _context.Transactions
            .Include(t => t.Person)
            .Include(t => t.Category)
            .FirstOrDefaultAsync(t => t.UserId == userId && t.Id == transactionId);
    }

    public async Task<Transaction?> CreateAsync(Guid userId, Transaction transaction)
    {
        transaction.UserId = userId;
        _context.Transactions.Add(transaction);
        await _context.SaveChangesAsync();
        return transaction;
    }

    public async Task<Transaction?> UpdateAsync(Guid userId, Transaction transaction)
    {
        var existingTransaction = await GetByIdAsync(userId, transaction.Id);
        if (existingTransaction == null) return null;

        existingTransaction.Description = transaction.Description;
        existingTransaction.Amount = transaction.Amount;
        existingTransaction.TransactionType = transaction.TransactionType;
        existingTransaction.PersonId = transaction.PersonId;
        existingTransaction.CategoryId = transaction.CategoryId;

        await _context.SaveChangesAsync();
        return existingTransaction;
    }

    public async Task DeleteAsync(Guid userId, Guid transactionId)
    {
        var transaction = await GetByIdAsync(userId, transactionId);
        if (transaction != null)
        {
            _context.Transactions.Remove(transaction);
            await _context.SaveChangesAsync();
        }
    }
}