using DotNetEnv;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using System.Text;
using FluentValidation;
using Microsoft.OpenApi.Models;


Env.Load();

var builder = WebApplication.CreateBuilder(args);

// ENV
var connectionString = $"server={Environment.GetEnvironmentVariable("DB_HOST")};" +
                       $"port={Environment.GetEnvironmentVariable("DB_PORT")};" +
                       $"database={Environment.GetEnvironmentVariable("DB_NAME")};" +
                       $"user={Environment.GetEnvironmentVariable("DB_USER")};" +
                       $"password={Environment.GetEnvironmentVariable("DB_PASS")}";

// DB
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseMySql(
        builder.Configuration.GetConnectionString("DefaultConnection"),
        new MySqlServerVersion(new Version(8, 1, 0))
    )
);

// DI
builder.Services.AddScoped<IUserRepository, UserRepository>();
builder.Services.AddScoped<IAuthService, AuthService>();
builder.Services.AddScoped<ICategoryRepository, CategoryRepository>();
builder.Services.AddScoped<ICategoryService, CategoryService>();
builder.Services.AddValidatorsFromAssemblyContaining<Program>();
builder.Services.AddScoped<IValidator<CreatePersonDto>, PersonValidator<CreatePersonDto>>();
builder.Services.AddScoped<IValidator<UpdatePersonDto>, PersonValidator<UpdatePersonDto>>();
builder.Services.AddScoped<IValidator<CreateCategoryDto>, CategoryValidator<CreateCategoryDto>>();
builder.Services.AddScoped<IValidator<UpdateCategoryDto>, CategoryValidator<UpdateCategoryDto>>();
builder.Services.AddScoped<IPersonRepository, PersonRepository>();
builder.Services.AddScoped<IPersonService, PersonService>();
builder.Services.AddScoped<ITransactionRepository, TransactionRepository>();
builder.Services.AddScoped<ITransactionService, TransactionService>();
builder.Services.AddScoped<IValidator<CreateTransactionDto>, CreateTransactionValidator>();
builder.Services.AddScoped<IValidator<UpdateTransactionDto>, UpdateTransactionValidator>();
builder.Services.AddScoped<IReportRepository, ReportRepository>();
builder.Services.AddScoped<IReportService, ReportService>();

// Adicionar cors
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
    {
        policy
            .WithOrigins(
                "http://localhost:3000",
                "http://localhost:5173",
                "http://localhost:5000"
            )
            .AllowAnyHeader()
            .AllowAnyMethod()
            .AllowCredentials();
    });
});

// JWT
var key = Encoding.ASCII.GetBytes(Environment.GetEnvironmentVariable("JWT_KEY")!);


// Configuração da autenticação JWT
builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
{
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = true,
        ValidateAudience = true,
        ValidateIssuerSigningKey = true,
        ValidIssuer = Environment.GetEnvironmentVariable("JWT_ISSUER"),
        ValidAudience = Environment.GetEnvironmentVariable("JWT_AUDIENCE"),
        IssuerSigningKey = new SymmetricSecurityKey(key)
    };
});
// Authorization
builder.Services.AddAuthorization();

// Swagger
builder.Services.AddEndpointsApiExplorer();

// Configuração do Swagger para suportar JWT
builder.Services.AddSwaggerGen(options =>
{
    options.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
    {
        Name = "Authorization",
        Type = SecuritySchemeType.Http,
        Scheme = "bearer",
        BearerFormat = "JWT",
        In = ParameterLocation.Header,
        Description = "Digite: Bearer {seu token}"
    });

    options.AddSecurityRequirement(new OpenApiSecurityRequirement
    {
        {
            new OpenApiSecurityScheme
            {
                Reference = new OpenApiReference
                {
                    Type = ReferenceType.SecurityScheme,
                    Id = "Bearer"
                }
            },
            new string[] {}
        }
    });
});

// Build da aplicação
var app = builder.Build();

// Configuração do Swagger
app.UseSwagger();

// Configuração do Swagger UI
app.UseSwaggerUI();

// Habilitar CORS
app.UseCors("AllowFrontend");

// Middleware de autenticação
app.UseAuthentication();
// Middleware de autorização
app.UseAuthorization();

app.MapGet("/", () => "API rodando");
// Endpoints de Autenticação
app.MapAuthEndpoints();

// Endpoints de Pessoas
app.MapPersonEndpoints();

// Endpoints de Categorias
app.MapCategoryEndpoints();

// Endpoints de Transações
app.MapTransactionEndpoints();

// Endpoints de Relatórios
app.MapReportEndpoints();

// Rodar a aplicação
app.Run();