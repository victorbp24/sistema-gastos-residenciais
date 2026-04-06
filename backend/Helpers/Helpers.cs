using System.Security.Claims;

// Helper para obter o UserId do ClaimsPrincipal Autenticado
public static class ClaimsExtensions
{
    public static Guid? GetUserId(this ClaimsPrincipal user)
    {
        var id = user.FindFirst(ClaimTypes.NameIdentifier)?.Value;
        return id == null ? null : Guid.Parse(id);
    }
}