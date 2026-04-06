public class CreateCategoryDto : ICategoryDto
{
    public string Description { get; set; } = string.Empty;
    public string PurposeType { get; set; } = string.Empty;
}