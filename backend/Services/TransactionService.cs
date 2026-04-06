public class TransactionService : ITransactionService
{
    private readonly ITransactionRepository _transactionRepository;
    private readonly IPersonRepository _personRepository;
    private readonly ICategoryRepository _categoryRepository;

    public TransactionService(
        ITransactionRepository transactionRepository,
        IPersonRepository personRepository,
        ICategoryRepository categoryRepository)
    {
        _transactionRepository = transactionRepository;
        _personRepository = personRepository;
        _categoryRepository = categoryRepository;
    }

    public async Task<ApiResponse<List<TransactionDto>>> GetAllAsync(Guid userId)
    {
        var transactions = await _transactionRepository.GetAllAsync(userId);

        var result = transactions.Select(t => new TransactionDto
        {
            Id = t.Id,
            Description = t.Description,
            Amount = t.Amount,
            TransactionType = t.TransactionType.ToString(),
            PersonId = t.PersonId,
            CategoryId = t.CategoryId,
            personName = t.Person.Name,
            categoryName = t.Category.Description
        }).ToList();

        return ApiResponse<List<TransactionDto>>.SuccessResponse(result);
    }

    public async Task<ApiResponse<TransactionDto?>> GetByIdAsync(Guid userId, Guid transactionId)
    {
        var transaction = await _transactionRepository.GetByIdAsync(userId, transactionId);

        if (transaction == null)
            return ApiResponse<TransactionDto?>.ErrorResponse("Transação não encontrada");

        var result = new TransactionDto
        {
            Id = transaction.Id,
            Description = transaction.Description,
            Amount = transaction.Amount,
            TransactionType = transaction.TransactionType.ToString(),
            PersonId = transaction.PersonId,
            CategoryId = transaction.CategoryId,
            personName = transaction.Person.Name,
            categoryName = transaction.Category.Description
        };

        return ApiResponse<TransactionDto?>.SuccessResponse(result);
    }

    public async Task<ApiResponse<TransactionDto?>> CreateAsync(Guid userId, CreateTransactionDto dto)
    {
        var person = await _personRepository.GetByIdAsync(userId, dto.PersonId);
        if (person == null)
            return ApiResponse<TransactionDto?>.ErrorResponse("Pessoa não encontrada");

        var category = await _categoryRepository.GetByIdAsync(userId, dto.CategoryId);
        if (category == null)
            return ApiResponse<TransactionDto?>.ErrorResponse("Categoria não encontrada");

        // Regra: menor de idade só pode despesa
        var transactionType = Enum.Parse<TransactionType>(dto.TransactionType, true);

        if (person.Age < 18 && transactionType != TransactionType.Despesa)
        {
            return ApiResponse<TransactionDto?>.ErrorResponse("Menores de idade só podem ter despesas");
        }

        // Regra: categoria compatível
        var categoryPurpose = category.PurposeType;

        var isCompatible =
            categoryPurpose == PurposeType.Ambas ||
            (categoryPurpose == PurposeType.Receita && transactionType == TransactionType.Receita) ||
            (categoryPurpose == PurposeType.Despesa && transactionType == TransactionType.Despesa);

        // Categoria "Other" não deve ser usada
        if (categoryPurpose == PurposeType.Other)
        {
            return ApiResponse<TransactionDto?>.ErrorResponse("Categoria com finalidade 'Other' não pode ser utilizada");
        }

        if (!isCompatible)
        {
            return ApiResponse<TransactionDto?>.ErrorResponse("Categoria incompatível com o tipo da transação");
        }

        var transaction = new Transaction
        {
            Description = dto.Description,
            Amount = dto.Amount,
            TransactionType = transactionType,
            PersonId = dto.PersonId,
            CategoryId = dto.CategoryId,
            UserId = userId
        };

        var created = await _transactionRepository.CreateAsync(userId, transaction);

        var result = new TransactionDto
        {
            Description = created.Description,
            Amount = created.Amount,
            TransactionType = created.TransactionType.ToString(),
            PersonId = created.PersonId,
            CategoryId = created.CategoryId
        };

        return ApiResponse<TransactionDto?>.SuccessResponse(result, "Transação criada com sucesso");
    }

    public async Task<ApiResponse<TransactionDto?>> UpdateAsync(Guid userId, Guid transactionId, UpdateTransactionDto dto)
    {
        var existing = await _transactionRepository.GetByIdAsync(userId, transactionId);
        if (existing == null)
            return ApiResponse<TransactionDto?>.ErrorResponse("Transação não encontrada");

        var person = await _personRepository.GetByIdAsync(userId, existing.PersonId);
        if (person == null)
            return ApiResponse<TransactionDto?>.ErrorResponse("Pessoa não encontrada");

        // Busca a categoria nova (se informada) ou mantém a existente
        var categoryId = dto.CategoryId ?? existing.CategoryId;
        var category = await _categoryRepository.GetByIdAsync(userId, categoryId);
        if (category == null)
            return ApiResponse<TransactionDto?>.ErrorResponse("Categoria não encontrada");

        var transactionType = dto.TransactionType != null
            ? Enum.Parse<TransactionType>(dto.TransactionType, true)
            : existing.TransactionType;
        if (person.Age < 18 && transactionType != TransactionType.Despesa)
            return ApiResponse<TransactionDto?>.ErrorResponse("Menores de idade só podem ter despesas");

        var categoryPurpose = category.PurposeType;

        if (categoryPurpose == PurposeType.Other)
            return ApiResponse<TransactionDto?>.ErrorResponse("Categoria com finalidade 'Other' não pode ser utilizada");

        var isCompatible =
            categoryPurpose == PurposeType.Ambas ||
            (categoryPurpose == PurposeType.Receita && transactionType == TransactionType.Receita) ||
            (categoryPurpose == PurposeType.Despesa && transactionType == TransactionType.Despesa);

        if (!isCompatible)
            return ApiResponse<TransactionDto?>.ErrorResponse("Categoria incompatível com o tipo da transação");

        existing.Description = dto.Description ?? existing.Description;
        existing.Amount = dto.Amount ?? existing.Amount;         // decimal? → decimal
        existing.TransactionType = transactionType;
        existing.CategoryId = categoryId;                        // Guid? → Guid

        var updated = await _transactionRepository.UpdateAsync(userId, existing);

        if (updated == null)
            return ApiResponse<TransactionDto?>.ErrorResponse("Erro ao atualizar transação");

        var result = new TransactionDto
        {
            Id = updated.Id,
            Description = updated.Description,
            Amount = updated.Amount,
            TransactionType = updated.TransactionType.ToString(),
            PersonId = updated.PersonId,
            CategoryId = updated.CategoryId
        };

        return ApiResponse<TransactionDto?>.SuccessResponse(result, "Transação atualizada com sucesso");
    }

    public async Task<ApiResponse<string>> DeleteAsync(Guid userId, Guid transactionId)
    {
        var existing = await _transactionRepository.GetByIdAsync(userId, transactionId);

        if (existing == null)
            return ApiResponse<string>.ErrorResponse("Transação não encontrada");

        await _transactionRepository.DeleteAsync(userId, transactionId);

        return ApiResponse<string>.SuccessResponse("", "Transação deletada com sucesso");
    }
}