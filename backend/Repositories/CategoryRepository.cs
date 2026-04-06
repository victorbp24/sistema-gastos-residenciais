using Microsoft.EntityFrameworkCore;

/*
 Implementação do repositório de categorias utilizando Entity Framework Core, 
 seguindo a interface ICategoryRepository para garantir a abstração
  e flexibilidade na implementação.
*/
public class CategoryRepository : ICategoryRepository
{
    private readonly AppDbContext _context;

    public CategoryRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<Category> CreateAsync(Guid userId, Category category)
    {
        category.UserId = userId;
        _context.Categories.Add(category);
        await _context.SaveChangesAsync();
        return category;
    }

    public async Task DeleteAsync(Guid userId, Guid id)
    {
        var category = await _context.Categories.FirstOrDefaultAsync(c => c.Id == id && c.UserId == userId);
        if (category != null)
        {
            _context.Categories.Remove(category);
            await _context.SaveChangesAsync();
        }
    }

    public async Task<IEnumerable<Category>> GetAllAsync(Guid userId)
    {
        return await _context.Categories.Where(c => c.UserId == userId).ToListAsync();
    }

    public async Task<Category?> GetByIdAsync(Guid userId, Guid id)
    {
        return await _context.Categories.FirstOrDefaultAsync(c => c.Id == id && c.UserId == userId);
    }

    public async Task<Category?> UpdateAsync(Guid userId, Category category)
    {
        var existingCategory = await _context.Categories.FirstOrDefaultAsync(c => c.Id == category.Id && c.UserId == userId);
        if (existingCategory != null)
        {
            existingCategory.Description = category.Description;
            existingCategory.PurposeType = category.PurposeType;
            await _context.SaveChangesAsync();
            return existingCategory;
        }
        return null;
    }
}