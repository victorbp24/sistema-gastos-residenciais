/*
Abstração por meio de interfaces para o serviço de pessoas,
 permitindo uma implementação flexível e testável.
*/

public interface IPersonService
{
    Task<ApiResponse<List<PersonDto>>> GetAll(Guid userId);
    Task<ApiResponse<PersonDto>> GetById(Guid userId, Guid personId);
    Task<ApiResponse<PersonDto>> Create(Guid userId, CreatePersonDto dto);
    Task<ApiResponse<PersonDto>> Update(Guid userId, Guid personId, UpdatePersonDto dto);
    Task<ApiResponse<string>> Delete(Guid userId, Guid personId);
}