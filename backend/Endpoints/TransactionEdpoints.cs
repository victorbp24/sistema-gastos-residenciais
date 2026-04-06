using FluentValidation;
using System.Security.Claims;

public static class TransactionEndpoints
{
    public static void MapTransactionEndpoints(this WebApplication app)
    {
        // ROTA POST - Criar nova transação
        app.MapPost("/transactions", async (
            CreateTransactionDto dto,
            IValidator<CreateTransactionDto> validator,
            ITransactionService transactionService,
            ClaimsPrincipal user) =>
        {
            var validation = await validator.ValidateAsync(dto);
            if (!validation.IsValid)
                return Results.BadRequest(validation.Errors);

            var userId = user.GetUserId();
            if (userId == null) return Results.Unauthorized();

            var result = await transactionService.CreateAsync(userId.Value, dto);

            if (!result.Success)
                return Results.BadRequest(result);

            return Results.Created($"/transactions", result);
        })
        .RequireAuthorization() // Exige autenticação para acessar esta rota
        .WithTags("Transactions");

        // ROTA GET - Listar todas as transações do usuário
        app.MapGet("/transactions", async (
            ITransactionService transactionService,
            ClaimsPrincipal user) =>
        {
            var userId = user.GetUserId();
            if (userId == null) return Results.Unauthorized();

            var result = await transactionService.GetAllAsync(userId.Value);

            if (!result.Success)
                return Results.BadRequest(result);

            return Results.Ok(result);
        })
        .RequireAuthorization() // Exige autenticação para acessar esta rota
        .WithTags("Transactions");

        // ROTA GET - Obter detalhes de uma transação específica
        app.MapGet("/transactions/{id}", async (
            Guid id,
            ITransactionService transactionService,
            ClaimsPrincipal user) =>
        {
            var userId = user.GetUserId();
            if (userId == null) return Results.Unauthorized();

            var result = await transactionService.GetByIdAsync(userId.Value, id);

            if (!result.Success)
                return Results.NotFound(result);

            return Results.Ok(result);
        })
        .RequireAuthorization() // Exige autenticação para acessar esta rota
        .WithTags("Transactions");

        // ROTA PUT - Atualizar uma transação existente 
        app.MapPut("/transactions/{id}", async (
            Guid id,
            UpdateTransactionDto dto,
            IValidator<UpdateTransactionDto> validator,
            ITransactionService transactionService,
            ClaimsPrincipal user) =>
        {
            var validation = await validator.ValidateAsync(dto);
            if (!validation.IsValid)
                return Results.BadRequest(validation.Errors);

            var userId = user.GetUserId();
            if (userId == null) return Results.Unauthorized();


            var result = await transactionService.UpdateAsync(userId.Value, id, dto);

            if (!result.Success)
                return Results.NotFound(result);

            return Results.Ok(result);
        })
        .RequireAuthorization() // Exige autenticação para acessar esta rota
        .WithTags("Transactions");

        // ROTA DELETE - Excluir uma transação
        app.MapDelete("/transactions/{id}", async (
            Guid id,
            ITransactionService transactionService,
            ClaimsPrincipal user) =>
        {
            var userId = user.GetUserId();
            if (userId == null) return Results.Unauthorized();

            var result = await transactionService.DeleteAsync(userId.Value, id);

            if (!result.Success)
                return Results.NotFound(result);

            return Results.NoContent();
        })
        .RequireAuthorization() // Exige autenticação para acessar esta rota
        .WithTags("Transactions");
    }
}