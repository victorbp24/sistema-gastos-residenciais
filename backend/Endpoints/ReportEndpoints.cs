// ReportEndpoints.cs
using System.Security.Claims;

public static class ReportEndpoints
{
    public static void MapReportEndpoints(this WebApplication app)
    {
        app.MapGet("/reports/persons", async (
            IReportService reportService,
            ClaimsPrincipal user) =>
        {
            var userId = user.GetUserId();
            if (userId == null) return Results.Unauthorized();

            var result = await reportService.GetPersonReportAsync(userId.Value);
            return Results.Ok(result);
        })
        .RequireAuthorization()
        .WithTags("Reports");

        app.MapGet("/reports/categories", async (
            IReportService reportService,
            ClaimsPrincipal user) =>
        {
            var userId = user.GetUserId();
            if (userId == null) return Results.Unauthorized();

            var result = await reportService.GetCategoryReportAsync(userId.Value);
            return Results.Ok(result);
        })
        .RequireAuthorization()
        .WithTags("Reports");
    }
}