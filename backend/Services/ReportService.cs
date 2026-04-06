public class ReportService : IReportService
{
    private readonly IReportRepository _reportRepository;

    public ReportService(IReportRepository reportRepository)
    {
        _reportRepository = reportRepository;
    }

    public async Task<ApiResponse<PersonReportDto>> GetPersonReportAsync(Guid userId)
    {
        var report = await _reportRepository.GetPersonReportAsync(userId);
        return ApiResponse<PersonReportDto>.SuccessResponse(report);
    }

    public async Task<ApiResponse<CategoryReportDto>> GetCategoryReportAsync(Guid userId)
    {
        var report = await _reportRepository.GetCategoryReportAsync(userId);
        return ApiResponse<CategoryReportDto>.SuccessResponse(report);
    }
}