using FluentValidation;

public class UpdateTransactionValidator : AbstractValidator<UpdateTransactionDto>
{
    public UpdateTransactionValidator()
    {
        When(x => x.Description != null, () =>
        {
            RuleFor(x => x.Description)
                .NotEmpty().WithMessage("Descrição não pode ser vazia")
                .MinimumLength(3).WithMessage("Descrição deve ter pelo menos 3 caracteres")
                .MaximumLength(400).WithMessage("Descrição deve ter no máximo 400 caracteres");
        });

        When(x => x.Amount.HasValue, () =>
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



        When(x => x.CategoryId.HasValue, () =>
        {
            RuleFor(x => x.CategoryId)
                .NotEmpty().WithMessage("Id de Categoria inválido");
        });
    }
}