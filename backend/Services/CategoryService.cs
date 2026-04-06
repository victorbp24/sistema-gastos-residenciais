/*

Serviço de gerenciamento de categorias que lida com a criação, obtenção e atualização de categorias.
implementa a interface ICategoryService e utiliza 
ICategoryRepository para acessar os dados das categorias.

*/

public class CategoryService : ICategoryService
{

    // Repositório de categorias para acessar os dados das categorias
    private readonly ICategoryRepository _repository;

    // Construtor que recebe o repositório de categorias via injeção de dependência
    public CategoryService(ICategoryRepository repository)
    {
        _repository = repository;
    }

    // Método para criar uma nova categoria
    public async Task<ApiResponse<CategoryDto>> Create(Guid userId, CreateCategoryDto dto)
    {
        // Validações básicas para garantir que os dados necessários foram fornecidos
        if (string.IsNullOrWhiteSpace(dto.PurposeType))
        {
            return ApiResponse<CategoryDto>.ErrorResponse("O tipo de finalidade é obrigatório");
        }

        // Tenta converter a string do tipo de finalidade para o enum correspondente
        if (!Enum.TryParse<PurposeType>(dto.PurposeType, true, out var purposeType))
        {
            return ApiResponse<CategoryDto>.ErrorResponse("Tipo de finalidade inválido");
        }
        // Cria uma nova instância de Category com os dados fornecidos e o ID do usuário
        var category = new Category
        {
            Description = dto.Description,
            PurposeType = purposeType,
            UserId = userId
        };
        // Salva a nova categoria no banco de dados usando o repositório
        await _repository.CreateAsync(userId, category);

        // Mapeia os dados da categoria criada para um DTO (Data Transfer Object)
        //  que será retornado na resposta
        var categoryDto = new CategoryDto
        {
            Id = category.Id.ToString(),
            Description = category.Description,
            PurposeType = category.PurposeType.ToString()
        };

        // Retorna uma resposta de sucesso contendo os dados da categoria criada   
        return ApiResponse<CategoryDto>.SuccessResponse(categoryDto, "Categoria criada com sucesso");
    }


    // Método para obter todas as categorias de um usuário específico
    public async Task<ApiResponse<List<CategoryDto>>> GetAll(Guid userId)
    {
        var categories = await _repository.GetAllAsync(userId);
        // Mapeia os dados das categorias para uma lista de DTOs (Data Transfer Objects)
        //  que será retornada na resposta
        var categoryDtos = categories.Select(c => new CategoryDto
        {
            Id = c.Id.ToString(),
            Description = c.Description,
            PurposeType = c.PurposeType.ToString()
        }).ToList();

        return ApiResponse<List<CategoryDto>>.SuccessResponse(categoryDtos);
    }

    // Método para obter uma categoria específica por ID para um usuário específico
    public async Task<ApiResponse<CategoryDto>> GetById(Guid userId, Guid categoryId)
    {
        var category = await _repository.GetByIdAsync(userId, categoryId);
        // Verifica se a categoria existe
        if (category == null)
            return ApiResponse<CategoryDto>.ErrorResponse("Categoria não encontrada");

        // Mapeia os dados da categoria para um DTO (Data Transfer Object)
        var categoryDto = new CategoryDto
        {
            Id = category.Id.ToString(),
            Description = category.Description,
            PurposeType = category.PurposeType.ToString()
        };

        // Retorna uma resposta de sucesso contendo os dados da categoria encontrada

        return ApiResponse<CategoryDto>.SuccessResponse(categoryDto);
    }

    // Método para atualizar uma categoria existente para um usuário específico
    public async Task<ApiResponse<CategoryDto>> Update(Guid userId, Guid categoryId, UpdateCategoryDto dto)
    {
        var existingCategory = await _repository.GetByIdAsync(userId, categoryId);
        if (existingCategory == null)
            return ApiResponse<CategoryDto>.ErrorResponse("Categoria não encontrada");

        // Só atualiza os campos que foram fornecidos
        if (!string.IsNullOrEmpty(dto.Description))
            existingCategory.Description = dto.Description;

        if (!string.IsNullOrEmpty(dto.PurposeType))
        {
            if (!Enum.TryParse<PurposeType>(dto.PurposeType, true, out var purposeType))
            {
                return ApiResponse<CategoryDto>.ErrorResponse("Tipo de finalidade inválido");
            }

            existingCategory.PurposeType = purposeType;
        }

        // Atualiza a categoria no banco de dados usando o repositório
        var updatedCategory = await _repository.UpdateAsync(userId, existingCategory);
        if (updatedCategory == null)
            return ApiResponse<CategoryDto>.ErrorResponse("Erro ao atualizar categoria");

        var categoryDto = new CategoryDto
        {
            Id = updatedCategory.Id.ToString(),
            Description = updatedCategory.Description,
            PurposeType = updatedCategory.PurposeType.ToString()
        };

        return ApiResponse<CategoryDto>.SuccessResponse(categoryDto, "Categoria atualizada com sucesso");
    }

    // Método para deletar uma categoria existente para um usuário específico
    public async Task<ApiResponse<string>> Delete(Guid userId, Guid categoryId)
    {
        var existingCategory = await _repository.GetByIdAsync(userId, categoryId);

        // Verifica se a categoria existe antes de tentar deletar
        if (existingCategory == null)
        {
            return ApiResponse<string>.ErrorResponse("Categoria não encontrada");
        }
        // Deleta a categoria usando o repositório
        await _repository.DeleteAsync(userId, categoryId);
        // Retorna uma resposta de sucesso indicando que a categoria foi deletada
        return ApiResponse<string>.SuccessResponse("", "Categoria deletada com sucesso");
    }
}