using FluentValidation;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

public static class CategoryEndpoints
{
    // Endpoints para CRUD de Categorias
    public static void MapCategoryEndpoints(this WebApplication app)
    {
        // Criar Categoria
        app.MapPost("/categories", async (CreateCategoryDto dto, IValidator<CreateCategoryDto> validator, ICategoryService categoryService, ClaimsPrincipal user) =>
        {
            var validation = await validator.ValidateAsync(dto);
            if (!validation.IsValid)
                return Results.BadRequest(validation.Errors);

            var userId = user.GetUserId();
            if (userId == null) return Results.Unauthorized();

            var result = await categoryService.Create(userId.Value, dto);
            if (!result.Success)
                return Results.BadRequest(result);

            return Results.Created($"/categories/{result.Data.Id}", result);
        }).RequireAuthorization().WithTags("Categories"); // Requer autenticação para criar categorias

        // Listar Categorias
        app.MapGet("/categories", async (ICategoryService categoryService, ClaimsPrincipal user) =>
        {
            var userId = user.GetUserId();
            if (userId == null) return Results.Unauthorized();

            var result = await categoryService.GetAll(userId.Value);
            if (!result.Success)
                return Results.BadRequest(result);

            return Results.Ok(result);
        }).RequireAuthorization().WithTags("Categories"); // Requer autenticação para listar categorias

        // Obter Categoria por ID
        app.MapGet("/categories/{id}", async (Guid id, ICategoryService categoryService, ClaimsPrincipal user) =>
        {
            var userId = user.GetUserId();
            if (userId == null) return Results.Unauthorized();

            var result = await categoryService.GetById(userId.Value, id);
            if (!result.Success)
                return Results.NotFound(result);

            return Results.Ok(result);
        }).RequireAuthorization().WithTags("Categories"); // Requer autenticação para obter categoria por ID

        // Atualizar Categoria
        app.MapPut("/categories/{id}", async (Guid id, UpdateCategoryDto dto, IValidator<UpdateCategoryDto> validator, ICategoryService categoryService, ClaimsPrincipal user) =>
        {
            var validation = await validator.ValidateAsync(dto);
            if (!validation.IsValid)
                return Results.BadRequest(validation.Errors);

            // Obter UserId do ClaimsPrincipal usando o helper
            var userId = user.GetUserId();
            if (userId == null) return Results.Unauthorized();

            var result = await categoryService.Update(userId.Value, id, dto);
            if (!result.Success)
                return Results.NotFound(result);

            return Results.Ok(result);
        }).RequireAuthorization().WithTags("Categories"); // Requer autenticação para atualizar categoria

        // Deletar Categoria
        app.MapDelete("/categories/{id}", async (Guid id, ICategoryService categoryService, ClaimsPrincipal user) =>
        {
            var userId = user.GetUserId();
            if (userId == null) return Results.Unauthorized();

            var result = await categoryService.Delete(userId.Value, id);
            if (!result.Success)
                return Results.BadRequest(result);

            return Results.NoContent();
        }).RequireAuthorization().WithTags("Categories"); // Requer autenticação para deletar categoria
    }
}