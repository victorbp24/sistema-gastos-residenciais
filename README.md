# Sistema de Controle de Gastos Residenciais

Aplicação fullstack desenvolvida como teste técnico, com o objetivo de gerenciar gastos residenciais por pessoa, incluindo controle de receitas, despesas e categorias.

## Tecnologias Utilizadas

- Back-end: C# com .NET
- Front-end: React com TypeScript
- Banco de dados: Mysql 8
- Docker e Docker Compose

---

## Regras de Negócio

- CRUD completo de Pessoas
- CRUD completo de Categorias
- CRUD completo de Transações
- Exclusão em cascata: ao remover uma pessoa, suas transações também são removidas
- Menores de idade (menos de 18 anos) só podem ter despesas
- Validação de categorias:
  - Transações do tipo "receita" só aceitam categorias de receita ou categoria = ambas
  - Transações do tipo "despesa" só aceitam categorias de despesa ou categoria = ambas
- Cálculo de totais:
  - Total de receitas, despesas e saldo por pessoa
  - Total geral consolidado

---

## Estrutura do Projeto

/backend → API em .NET  
/frontend → Aplicação React  
/docker-compose.yml  

---

## Pré-requisitos

- Docker
- Docker Compose

---

##  Como rodar o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/victorbp24/sistema-gastos-residenciais
cd sistema-gastos-residenciais
```

### 3. Configurar o arquivo de ambiente (.env)

Crie um arquivo `.env` na raiz do projeto com base no arquivo de exemplo `.env.example`:

```bash
cp .env.example .env

```
Em seguida, edite o arquivo .env e ajuste as variáveis de ambiente conforme necessário (como credenciais do banco de dados e configurações da aplicação).

### 3. Subir os containers

```bash
docker compose up -d --build
```

Esse comando irá buildar e subir todos os serviços necessários.


### 4. Acessar a aplicação

Frontend: http://localhost:3000
Backend: http://localhost:5000
Swagger Doc: http://localhost:5000/swagger


### 5. Parar a aplicação
```bash
docker compose down
```

Os dados são armazenados em banco de dados configurado via Docker, 
garantindo persistência mesmo após reiniciar os containers.

Muito Obrigado!
