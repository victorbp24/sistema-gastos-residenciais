using System.Text.Json.Serialization;

[JsonConverter(typeof(JsonStringEnumConverter))]
public enum PurposeType
{
    Despesa,
    Receita,
    Ambas,
    Other
}