using Microsoft.EntityFrameworkCore;

/*
 Implementação do repositório de pessoas utilizando Entity Framework Core, 
 seguindo a interface IPersonRepository para garantir a abstração
  e flexibilidade na implementação.
*/
public class PersonRepository : IPersonRepository
{
    private readonly AppDbContext _context;

    public PersonRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<List<Person>> GetAllAsync(Guid userId)
    {
        return await _context.Persons.Where(p => p.UserId == userId).ToListAsync();
    }

    public async Task<Person?> GetByIdAsync(Guid userId, Guid personId)
    {
        return await _context.Persons.FirstOrDefaultAsync(p => p.UserId == userId && p.Id == personId);
    }

    public async Task<Person?> CreateAsync(Guid userId, Person person)
    {
        person.UserId = userId;
        _context.Persons.Add(person);
        await _context.SaveChangesAsync();
        return person;
    }

    public async Task<Person?> UpdateAsync(Guid userId, Person person)
    {
        var existingPerson = await GetByIdAsync(userId, person.Id);
        if (existingPerson == null) return null;

        existingPerson.Name = person.Name;
        existingPerson.Age = person.Age;

        await _context.SaveChangesAsync();
        return existingPerson;
    }

    public async Task DeleteAsync(Guid userId, Guid personId)
    {
        var person = await GetByIdAsync(userId, personId);
        if (person != null)
        {
            _context.Persons.Remove(person);
            await _context.SaveChangesAsync();
        }
    }
}