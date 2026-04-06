
/*
Uso de Abstração por meio de interfaces para o repositório de
 usuários, permitindo uma implementação flexível e testável.
*/
public interface IUserRepository
{
    Task<User?> GetByEmail(string email);
    Task Create(User user);

    Task<User?> GetById(Guid id);
}