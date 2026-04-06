using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.IdentityModel.Tokens;


/*
Serviço de autenticação que lida com registro, login e obtenção de informações do usuário.
implementa a interface IAuthService e utiliza 
IUserRepository para acessar os dados do usuário.
*/
public class AuthService : IAuthService
{

    // Repositório de usuários para acessar os dados do usuário
    private readonly IUserRepository _userRepository;

    // Construtor que recebe o repositório de usuários via injeção de dependência
    public AuthService(IUserRepository userRepository)
    {
        _userRepository = userRepository;
    }

    // Método para registrar um novo usuário
    public async Task<ApiResponse<string>> Register(RegisterDto dto)
    {
        var exists = await _userRepository.GetByEmail(dto.Email);

        // Verifica se o email já está cadastrado
        if (exists != null)
            // Retorna uma resposta de erro indicando que o email já está em uso
            return ApiResponse<string>.ErrorResponse("Email já cadastrado");

        // Cria um novo usuário com os dados fornecidos e hash da senha
        var user = new User
        {
            Name = dto.Name,
            Email = dto.Email,
            PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.Password)
        };

        // Salva o novo usuário no banco de dados
        await _userRepository.Create(user);

        // Retorna uma resposta de sucesso indicando que o usuário foi criado
        return ApiResponse<string>.SuccessResponse("", "Usuário criado com sucesso");
    }

    public async Task<ApiResponse<string>> Login(LoginDto dto)
    {
        // Busca o usuário pelo email fornecido
        var user = await _userRepository.GetByEmail(dto.Email);

        // Verifica se o usuário existe e se a senha fornecida corresponde ao hash armazenado
        if (user == null || !BCrypt.Net.BCrypt.Verify(dto.Password, user.PasswordHash))
            // Retorna uma resposta de erro indicando que as credenciais são inválidas
            return ApiResponse<string>.ErrorResponse("Credenciais inválidas");
        // Gera um token JWT para o usuário autenticado
        var token = GenerateJwt(user);
        // Retorna uma resposta de sucesso contendo o token JWT
        return ApiResponse<string>.SuccessResponse(token);
    }

    public async Task<ApiResponse<UserDto>> GetMe(Guid userId)
    {
        // Busca o usuário pelo ID fornecido
        var user = await _userRepository.GetById(userId);

        // Verifica se o usuário existe
        if (user == null)
            // Retorna uma resposta de erro indicando que o usuário não foi encontrado
            return ApiResponse<UserDto>.ErrorResponse("Usuário não encontrado");

        // Mapeia os dados do usuário para um DTO (Data Transfer Object)
        //  que será retornado na resposta
        var dto = new UserDto
        {
            Id = user.Id.ToString(),
            Email = user.Email,
            Name = user.Name,


            TotalPersons = user.Persons.Count,
            TotalTransactions = user.Transactions.Count,
            TotalCategories = user.Categories.Count

        };

        // Retorna uma resposta de sucesso contendo os dados do usuário
        return ApiResponse<UserDto>.SuccessResponse(dto);
    }

    // Método privado para gerar um token JWT para um usuário autenticado
    private string GenerateJwt(User user)
    {
        // Obtém a chave secreta para assinatura do token a partir das variáveis de ambiente
        var key = Encoding.ASCII.GetBytes(Environment.GetEnvironmentVariable("JWT_KEY")!);

        var tokenHandler = new JwtSecurityTokenHandler();
        var tokenDescriptor = new SecurityTokenDescriptor
        {
            Subject = new ClaimsIdentity(new[]
            {
                new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
                new Claim(ClaimTypes.Email, user.Email)
            }),
            Expires = DateTime.UtcNow.AddHours(2),
            Issuer = Environment.GetEnvironmentVariable("JWT_ISSUER"),
            Audience = Environment.GetEnvironmentVariable("JWT_AUDIENCE"),
            SigningCredentials = new SigningCredentials(
                new SymmetricSecurityKey(key),
                SecurityAlgorithms.HmacSha256Signature)
        };

        // Cria o token JWT usando o token handler e o descriptor definido
        var token = tokenHandler.CreateToken(tokenDescriptor);
        return tokenHandler.WriteToken(token);
    }




}