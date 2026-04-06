/*
Abstração por meio de interfaces para o serviço de autenticação,
 permitindo uma implementação flexível e testável.
*/

public interface IAuthService
{
    Task<ApiResponse<string>> Register(RegisterDto dto);
    Task<ApiResponse<string>> Login(LoginDto dto);

    Task<ApiResponse<UserDto>> GetMe(Guid userId);
}