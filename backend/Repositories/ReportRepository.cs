using Microsoft.EntityFrameworkCore;
/*
 Implementação do repositório de relatórios utilizando Entity Framework Core, 
 seguindo a interface IReportRepository para garantir a abstração
  e flexibilidade na implementação.
*/
public class ReportRepository : IReportRepository
{
    private readonly AppDbContext _context;

    public ReportRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<PersonReportDto> GetPersonReportAsync(Guid userId)
    {

        /* 
            Consulta para obter o relatório de pessoas, incluindo o 
            total de receitas e despesas para cada pessoa.

            A consulta utiliza LINQ para filtrar as pessoas pelo ID do usuário e
            calcular os totais de receitas e despesas com base nas transações 
            associadas a cada pessoa
         
         */
        var persons = await _context.Persons
            .Where(p => p.UserId == userId)
            .Select(p => new PersonSummaryDto
            {
                PersonId = p.Id,
                PersonName = p.Name,
                TotalReceitas = p.Transactions
                    .Where(t => t.TransactionType == TransactionType.Receita)
                    .Sum(t => t.Amount),
                TotalDespesas = p.Transactions
                    .Where(t => t.TransactionType == TransactionType.Despesa)
                    .Sum(t => t.Amount)
            })
            .ToListAsync();

        return new PersonReportDto
        {
            Persons = persons,
            TotalReceitas = persons.Sum(p => p.TotalReceitas),
            TotalDespesas = persons.Sum(p => p.TotalDespesas)
        };
    }

    public async Task<CategoryReportDto> GetCategoryReportAsync(Guid userId)
    {

        /*
            Consulta para obter o relatório de categorias, incluindo o 
            total de receitas e despesas para cada categoria.

            A consulta utiliza LINQ para filtrar as categorias pelo ID do usuário e
            calcular os totais de receitas e despesas com base nas transações 
            associadas a cada categoria
        */
        var categories = await _context.Categories
            .Where(c => c.UserId == userId)
            .Select(c => new CategorySummaryDto
            {
                CategoryId = c.Id,
                CategoryDescription = c.Description,
                TotalReceitas = c.Transactions
                    .Where(t => t.TransactionType == TransactionType.Receita)
                    .Sum(t => t.Amount),
                TotalDespesas = c.Transactions
                    .Where(t => t.TransactionType == TransactionType.Despesa)
                    .Sum(t => t.Amount)
            })
            .ToListAsync();

        return new CategoryReportDto
        {
            Categories = categories,
            TotalReceitas = categories.Sum(c => c.TotalReceitas),
            TotalDespesas = categories.Sum(c => c.TotalDespesas)
        };
    }
}