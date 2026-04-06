using FluentValidation;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
public static class PersonEndpoints
{
    public static void MapPersonEndpoints(this WebApplication app)
    {
        app.MapPost("/persons", async (CreatePersonDto dto, IValidator<CreatePersonDto> validator, AppDbContext db, ClaimsPrincipal user) =>
        {
            var validation = await validator.ValidateAsync(dto);
            if (!validation.IsValid)
                return Results.BadRequest(validation.Errors);

            var userId = user.GetUserId();

            if (userId == null) return Results.Unauthorized();

            var person = new Person
            {
                Name = dto.Name,
                Age = dto.Age,
                UserId = userId.Value
            };

            db.Persons.Add(person);
            await db.SaveChangesAsync();
            return Results.Created($"/persons/{person.Id}", person);
        }).RequireAuthorization().WithTags("Persons"); ;

        app.MapGet("/persons", async (AppDbContext db, ClaimsPrincipal user) =>
        {
            var userId = user.GetUserId();
            if (userId == null) return Results.Unauthorized();

            var persons = await db.Persons.Where(p => p.UserId == userId.Value).ToListAsync();
            return Results.Ok(persons);
        }).RequireAuthorization().WithTags("Persons"); ;

        app.MapGet("/persons/{id}", async (Guid id, AppDbContext db, ClaimsPrincipal user) =>
        {
            var userId = user.GetUserId();
            if (userId == null) return Results.Unauthorized();

            var person = await db.Persons.FirstOrDefaultAsync(p => p.Id == id && p.UserId == userId.Value);
            if (person == null) return Results.NotFound();

            return Results.Ok(person);
        }).RequireAuthorization().WithTags("Persons"); ;

        app.MapPut("/persons/{id}", async (Guid id, UpdatePersonDto dto, IValidator<UpdatePersonDto> validator, AppDbContext db, ClaimsPrincipal user) =>
        {
            var validation = await validator.ValidateAsync(dto);
            if (!validation.IsValid)
                return Results.BadRequest(validation.Errors);

            var userId = user.GetUserId();
            if (userId == null) return Results.Unauthorized();

            var person = await db.Persons.FirstOrDefaultAsync(p => p.Id == id && p.UserId == userId.Value);
            if (person == null) return Results.NotFound();

            person.Name = dto.Name;
            person.Age = dto.Age;
            await db.SaveChangesAsync();
            return Results.Ok(person);
        }).RequireAuthorization().WithTags("Persons"); ;

        app.MapDelete("/persons/{id}", async (Guid id, AppDbContext db, ClaimsPrincipal user) =>
        {
            var userId = user.GetUserId();
            if (userId == null) return Results.Unauthorized();

            var person = await db.Persons.FirstOrDefaultAsync(p => p.Id == id && p.UserId == userId.Value);
            if (person == null) return Results.NotFound();

            db.Persons.Remove(person);
            await db.SaveChangesAsync();
            return Results.NoContent();
        }).RequireAuthorization().WithTags("Persons"); ;
    }
}