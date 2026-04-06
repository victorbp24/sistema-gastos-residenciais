/*
    Uso de Abstração por meio de interfaces para o repositório de
     categorias, permitindo uma implementação flexível e testável.
*/

public interface ICategoryRepository
{
    Task<Category> CreateAsync(Guid userId, Category category);
    Task<Category?> GetByIdAsync(Guid userId, Guid id);
    Task<IEnumerable<Category>> GetAllAsync(Guid userId);
    Task<Category?> UpdateAsync(Guid userId, Category category);
    Task DeleteAsync(Guid userId, Guid id);
}