using FluentValidation;

public class CategoryValidator<T> : AbstractValidator<T> where T : ICategoryDto
{
    public CategoryValidator()
    {
        When(x => x.Description != null, () =>
        {
            RuleFor(x => x.Description)
                .NotEmpty().WithMessage("A descrição é obrigatória")
                .MinimumLength(3).WithMessage("A descrição deve ter pelo menos 3 caracteres")
                .MaximumLength(400).WithMessage("A descrição deve ter no máximo 400 caracteres");
        });

        When(x => !string.IsNullOrWhiteSpace(x.PurposeType), () =>
        {
            RuleFor(x => x.PurposeType)
                .Must(value => Enum.TryParse<PurposeType>(value, true, out _))
                .WithMessage("Tipo de finalidade inválido");
        });
    }
}