# Backend — C# .NET 9 (ASP.NET Core)

API REST para gerenciamento de gastos residenciais.
---

## Tecnologias

- [.NET 9] — ASP.NET Core Web API
- [Entity Framework Core] — ORM com MySQL
- [FluentValidation]— validação de dados
- [JWT Bearer] — autenticação
- [Swagger / Swashbuckle] — documentação dos endpoints

---

## Estrutura de pastas

```
/
├── Data/
│   └── AppDbContext.cs         # DbContext com mapeamento das entidades e relacionamentos
├── DTOs/                       # Objetos de transferência de dados
│   └── Interfaces/             # Abstrações/interfaces dos DTOs para fácil manutenção
├── Endpoints/                  # Definição dos endpoints mínimos (Minimal API)
├── Helpers/
│   └── ClaimsExtensions.cs     # Extensão para extrair UserId do ClaimsPrincipal
├── Migrations/                 # Migrations geradas pelo EF Core
├── Models/                     # Entidades do banco de dados
├── Repositories/               # Acesso a dados
│   └── Interfaces/             # Abstrações dos repositórios
├── Services/                   # Regras de negócio
│   └── Interfaces/             # Abstrações dos serviços
├── Validators/                 # Validadores FluentValidation
├── Properties/
│   └── launchSettings.json
├── .env                        # Variáveis de ambiente (não versionar)
├── appsettings.json
├── appsettings.Development.json
└── Program.cs                  # Ponto de entrada e configuração da aplicação
```

---

## Pré-requisitos

- [.NET 9 SDK]
- MySQL >= 8.0
- [EF Core CLI]

```bash
dotnet tool install --global dotnet-ef
```

---

## Variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto. **Não versione esse arquivo.**

```env
DB_HOST=
DB_PORT=
DB_NAME=
DB_USER=
DB_PASS=

JWT_KEY=
JWT_ISSUER=
JWT_AUDIENCE=
```

| Variável       | Descrição                          |
|----------------|------------------------------------|
| `DB_HOST`      | Host do banco MySQL                |
| `DB_PORT`      | Porta do MySQL (padrão: 3306)      |
| `DB_NAME`      | Nome do banco de dados             |
| `DB_USER`      | Usuário do banco                   |
| `DB_PASS`      | Senha do banco                     |
| `JWT_KEY`      | Chave secreta para assinar o JWT   |
| `JWT_ISSUER`   | Emissor do token                   |
| `JWT_AUDIENCE` | Audiência esperada do token        |

---

## Instalação e execução

```bash
# Restaure os pacotes
dotnet restore

# Execute a aplicação
dotnet run
```

---

## Banco de dados e Migrations

O `AppDbContext` mapeia as entidades `User`, `Person`, `Category` e `Transaction` com os seguintes relacionamentos:

- `User` → `Persons` (1:N, cascade delete)
- `User` → `Categories` (1:N, cascade delete)
- `Person` → `Transactions` (1:N, cascade delete)
- `Category` → `Transactions` (1:N, **restrict** — categoria não pode ser excluída se tiver transações vinculadas)
- `User` → `Transactions` (1:N, restrict)

### Aplicar migrations

```bash
# Criar uma nova migration
dotnet ef migrations add NomeDaMigration

# Aplicar ao banco de dados
dotnet ef database update
```

> As migrations ficam salvas na pasta `Migrations/`.

---

## Autenticação

A API utiliza **JWT Bearer**. O token deve ser enviado no header de todas as requisições autenticadas:

```
Authorization: Bearer <token>
```

O helper `ClaimsExtensions.GetUserId()` extrai o `UserId` do `ClaimsPrincipal` autenticado a partir da claim `NameIdentifier`.

---

## Enums

### `TransactionType`

Serializado como string no JSON.

| Valor     | Descrição        |
|-----------|------------------|
| `Receita` | Entrada de valor |
| `Despesa` | Saída de valor   |

### `PurposeType`

Serializado como string no JSON.

| Valor     | Descrição               |
|-----------|-------------------------|
| `Receita` | Apenas receitas         |
| `Despesa` | Apenas despesas         |
| `Ambas`   | Receitas e despesas     |
| `Other`   | Outro propósito         |

---

## Documentação dos endpoints

Com a aplicação rodando, acesse:

```
http://localhost:<porta>/swagger
```

Todos os endpoints estão documentados e podem ser testados diretamente pelo Swagger UI.

---

## Observações

- A validação das requisições é feita via **FluentValidation**, com os validadores em `Validators/`.
- DTOs possuem interfaces em `DTOs/Interfaces/` para facilitar manutenção e possível substituição de implementações.
- O mesmo padrão se aplica a `Repositories/` e `Services/`, todos com interfaces desacopladas.