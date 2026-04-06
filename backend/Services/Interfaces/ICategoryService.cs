
/*
Abstração por meio de interfaces para o serviço de categorias,
 permitindo uma implementação flexível e testável.
*/
public interface ICategoryService
{
    Task<ApiResponse<List<CategoryDto>>> GetAll(Guid userId);
    Task<ApiResponse<CategoryDto>> GetById(Guid userId, Guid categoryId);
    Task<ApiResponse<CategoryDto>> Create(Guid userId, CreateCategoryDto dto);
    Task<ApiResponse<CategoryDto>> Update(Guid userId, Guid categoryId, UpdateCategoryDto dto);
    Task<ApiResponse<string>> Delete(Guid userId, Guid categoryId);
}