/*
Abstração por meio de interfaces para o serviço de relatórios,
 permitindo uma implementação flexível e testável.
*/
public interface IReportService
{
    Task<ApiResponse<PersonReportDto>> GetPersonReportAsync(Guid userId);
    Task<ApiResponse<CategoryReportDto>> GetCategoryReportAsync(Guid userId);
}