/*
    Uso de Abstração por meio de interfaces para o repositório de
     pessoas, permitindo uma implementação flexível e testável.
*/

public interface IPersonRepository
{
    Task<List<Person>> GetAllAsync(Guid userId);
    Task<Person?> GetByIdAsync(Guid userId, Guid personId);
    Task<Person?> CreateAsync(Guid userId, Person person);
    Task<Person?> UpdateAsync(Guid userId, Person person);
    Task DeleteAsync(Guid userId, Guid personId);
}