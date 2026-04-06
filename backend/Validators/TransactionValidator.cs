using FluentValidation;

public class TransactionValidator : AbstractValidator<TransactionDto>
{
    public TransactionValidator()
    {
        When(x => x.Description != null, () =>
        {
            RuleFor(x => x.Description)
                .NotEmpty().WithMessage("Descrição é obrigatória")
                .MinimumLength(3).WithMessage("Descrição deve ter pelo menos 3 caracteres")
                .MaximumLength(400).WithMessage("Descrição deve ter no máximo 400 caracteres");
        });
        When(x => x.Amount > 0, () =>
        {
            RuleFor(x => x.Amount)
                .GreaterThan(0).WithMessage("O valor deve ser positivo.");
        });

        When(x => !string.IsNullOrWhiteSpace(x.TransactionType), () =>
        {
            RuleFor(x => x.TransactionType)
                .Must(value => Enum.TryParse<TransactionType>(value, true, out _))
                .WithMessage("Tipo de transação inválido");
        });

        When(x => x.PersonId != Guid.Empty, () =>
        {
            RuleFor(x => x.PersonId)
                .NotEmpty().WithMessage("PersonId é obrigatório");
        });

        When(x => x.CategoryId != Guid.Empty, () =>
        {
            RuleFor(x => x.CategoryId)
                .NotEmpty().WithMessage("CategoryId é obrigatório");
        });
    }

}