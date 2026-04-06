public class CategorySummaryDto
{
    public Guid CategoryId { get; set; }
    public string CategoryDescription { get; set; } = string.Empty;
    public decimal TotalReceitas { get; set; }
    public decimal TotalDespesas { get; set; }
    public decimal Saldo => TotalReceitas - TotalDespesas;
}

public class CategoryReportDto
{
    public List<CategorySummaryDto> Categories { get; set; } = new();
    public decimal TotalReceitas { get; set; }
    public decimal TotalDespesas { get; set; }
    public decimal SaldoLiquido => TotalReceitas - TotalDespesas;
}