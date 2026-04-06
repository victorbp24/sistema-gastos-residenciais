public class PersonService : IPersonService
{
    private readonly IPersonRepository _personRepository;

    public PersonService(IPersonRepository personRepository)
    {
        _personRepository = personRepository;
    }

    public async Task<ApiResponse<PersonDto>> Create(Guid userId, CreatePersonDto dto)
    {
        var person = new Person
        {
            Name = dto.Name,
            Age = dto.Age,
            UserId = userId
        };

        await _personRepository.CreateAsync(userId, person);

        var personDto = new PersonDto
        {
            Id = person.Id.ToString(),
            Name = person.Name,
            Age = person.Age
        };

        return ApiResponse<PersonDto>.SuccessResponse(personDto, "Pessoa criada com sucesso");
    }

    public async Task<ApiResponse<List<PersonDto>>> GetAll(Guid userId)
    {
        var persons = await _personRepository.GetAllAsync(userId);
        var personDtos = persons.Select(p => new PersonDto
        {
            Id = p.Id.ToString(),
            Name = p.Name,
            Age = p.Age

        }).ToList();

        return ApiResponse<List<PersonDto>>.SuccessResponse(personDtos);
    }

    public async Task<ApiResponse<PersonDto>> GetById(Guid userId, Guid personId)
    {
        var person = await _personRepository.GetByIdAsync(userId, personId);
        if (person == null)
            return ApiResponse<PersonDto>.ErrorResponse("Pessoa não encontrada");

        var personDto = new PersonDto
        {
            Id = person.Id.ToString(),
            Name = person.Name,
            Age = person.Age
        };

        return ApiResponse<PersonDto>.SuccessResponse(personDto);
    }

    public async Task<ApiResponse<PersonDto>> Update(Guid userId, Guid personId, UpdatePersonDto dto)
    {
        var existingPerson = await _personRepository.GetByIdAsync(userId, personId);
        if (existingPerson == null)
            return ApiResponse<PersonDto>.ErrorResponse("Pessoa não encontrada");

        // Só atualiza os campos que foram fornecidos
        if (!string.IsNullOrEmpty(dto.Name))
            existingPerson.Name = dto.Name;

        if (dto.Age > 0)
            existingPerson.Age = dto.Age;

        var updatedPerson = await _personRepository.UpdateAsync(userId, existingPerson);
        if (updatedPerson == null)
            return ApiResponse<PersonDto>.ErrorResponse("Erro ao atualizar pessoa");

        var personDto = new PersonDto
        {
            Id = updatedPerson.Id.ToString(),
            Name = updatedPerson.Name,
            Age = updatedPerson.Age
        };

        return ApiResponse<PersonDto>.SuccessResponse(personDto, "Pessoa atualizada com sucesso");
    }

    public async Task<ApiResponse<string>> Delete(Guid userId, Guid personId)
    {
        await _personRepository.DeleteAsync(userId, personId);
        return ApiResponse<string>.SuccessResponse("", "Pessoa deletada com sucesso");
    }

}