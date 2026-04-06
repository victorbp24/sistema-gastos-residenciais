using FluentValidation;

public class CreateTransactionValidator : AbstractValidator<CreateTransactionDto>
{
    public CreateTransactionValidator()
    {
        RuleFor(x => x.Description)
            .NotEmpty().WithMessage("Descrição é obrigatória")
            .MinimumLength(3).WithMessage("Descrição deve ter pelo menos 3 caracteres")
            .MaximumLength(400).WithMessage("Descrição deve ter no máximo 400 caracteres");

        RuleFor(x => x.Amount)
            .GreaterThan(0).WithMessage("O valor deve ser positivo.");

        RuleFor(x => x.TransactionType)
            .NotEmpty().WithMessage("Tipo de transação é obrigatório")
            .Must(value => Enum.TryParse<TransactionType>(value, true, out _))
            .WithMessage("Tipo de transação inválido");

        RuleFor(x => x.PersonId)
            .NotEmpty().WithMessage("PersonId é obrigatório");

        RuleFor(x => x.CategoryId)
            .NotEmpty().WithMessage("CategoryId é obrigatório");
    }
}