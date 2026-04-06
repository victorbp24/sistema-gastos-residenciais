
/*
    Uso de Abstração por meio de interfaces para o repositório de
     relatórios, permitindo uma implementação flexível e testável.
*/
public interface IReportRepository
{
    Task<PersonReportDto> GetPersonReportAsync(Guid userId);
    Task<CategoryReportDto> GetCategoryReportAsync(Guid userId);
}