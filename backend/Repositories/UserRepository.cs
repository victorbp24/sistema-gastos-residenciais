using Microsoft.EntityFrameworkCore;
/*
 Implementação do repositório de usuários utilizando Entity Framework Core, 
 seguindo a interface IUserRepository para garantir a abstração
  e flexibilidade na implementação.
*/
public class UserRepository : IUserRepository
{
    private readonly AppDbContext _context;

    public UserRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<User?> GetByEmail(string email)
    {
        return await _context.Users.FirstOrDefaultAsync(u => u.Email == email);
    }

    public async Task Create(User user)
    {
        _context.Users.Add(user);
        await _context.SaveChangesAsync();
    }

    public async Task<User?> GetById(Guid id)
    {
        // Busca o usuário pelo ID e inclui as coleções relacionadas para obter os totais
        // Retorna o usuário com as coleções de Persons, Transactions e Categories para calcular os totais
        return await _context.Users
            .Include(u => u.Persons)
            .Include(u => u.Transactions)
            .Include(u => u.Categories)
            .FirstOrDefaultAsync(u => u.Id == id);
    }
}