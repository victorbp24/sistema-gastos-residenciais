using FluentValidation;

public class PersonValidator<T> : AbstractValidator<T> where T : IPersonDto
{
    public PersonValidator()
    {
        When(x => x.Name != null, () =>
        {
            RuleFor(x => x.Name)
                .NotEmpty().WithMessage("O nome é obrigatório")
                .MinimumLength(3).WithMessage("O nome deve ter pelo menos 3 caracteres")
                .MaximumLength(200).WithMessage("O nome deve ter no máximo 200 caracteres");
        });

        When(x => x.Age != 0, () =>
        {
            RuleFor(x => x.Age)
                .GreaterThan(0).WithMessage("A idade deve ser maior que 0")
                .LessThanOrEqualTo(120).WithMessage("A idade deve ser no máximo 120");
        });
    }
}