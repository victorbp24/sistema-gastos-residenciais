using FluentValidation;
using System.Security.Claims;
public static class AuthEndpoints
{
    // Endpoints relacionados à autenticação (registro, login, perfil)
    public static void MapAuthEndpoints(this WebApplication app)
    {
        var group = app.MapGroup("/auth");

        // Endpoint de registro
        group.MapPost("/register", async (
            RegisterDto dto,
            IValidator<RegisterDto> validator,
            IAuthService authService) =>
        {
            var validation = await validator.ValidateAsync(dto);

            if (!validation.IsValid)
                return Results.BadRequest(validation.Errors);

            var result = await authService.Register(dto);
            return Results.Ok(result);
        }).WithTags("Auth");

        // Endpoint de login
        group.MapPost("/login", async (
            LoginDto dto,
            IValidator<LoginDto> validator,
            IAuthService authService) =>
        {
            var validation = await validator.ValidateAsync(dto);

            if (!validation.IsValid)
                return Results.BadRequest(validation.Errors);

            var token = await authService.Login(dto);
            return Results.Ok(token);
        }).WithTags("Auth");

        // Endpoint para obter o perfil do usuário autenticado
        group.MapGet("/me", async (ClaimsPrincipal user, IAuthService authService) =>
        {
            var userIdClaim = user.FindFirst(ClaimTypes.NameIdentifier)?.Value;

            if (userIdClaim == null)
                return Results.Unauthorized();

            var userId = Guid.Parse(userIdClaim);

            var result = await authService.GetMe(userId);

            if (!result.Success)
                return Results.BadRequest(result);

            return Results.Ok(result);
        }).RequireAuthorization().WithTags("Auth"); ;
    }
}