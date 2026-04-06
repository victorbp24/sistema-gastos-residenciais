# Frontend — React + TypeScript + Vite

Interface web para gerenciamento de gastos residenciais.

---

## Tecnologias

- [React.js] com [TypeScript]
- [Vite] — build tool e dev server
- [Tailwind CSS] — estilização utilitária
- [Axios] — requisições HTTP com interceptador de token
- [React Hot Toast] — notificações
- [Fontsource Nunito] — tipografia

---

## Estrutura de pastas

```
src/
├── api/
│   └── api.ts                  # Instância do Axios + interceptador Bearer Token
├── components/
│   ├── persons/                # Componentes de Pessoas
│   ├── categories/             # Componentes de Categorias
│   ├── transactions/           # Componentes de Transações
│   ├── reports/                # Componentes de Relatórios
│   ├── TopCard.tsx
│   └── ConfirmDialog.tsx
├── pages/                      # Páginas da aplicação
├── services/                   # Chamadas à API (por entidade)
├── types/
│   └── props/                  # Tipagens de props dos componentes
├── utils/                      # Funções utilitárias
├── validators/                 # Validações de formulários
└── App.tsx                     # Configuração de rotas
```

---

## Pré-requisitos

- Node.js >= 18
- npm ou yarn

---

## Instalação

```bash
# Clone o repositório
git clone <https://github.com/victorbp24/sistema-gastos-residenciais>
cd <frontend>

# Instale as dependências
npm install
```

---


## Scripts

```bash
# Desenvolvimento
npm run dev

# Build para produção
npm run build


```

---

## Autenticação

O arquivo `src/api/api.ts` configura uma instância do Axios com um interceptador que injeta automaticamente o Bearer Token em todas as requisições:

```ts
api.interceptors.response.use(
    (response) => {
        const { success, data, message } = response.data ?? {};

        // Login bem-sucedido: salva o token
        if (success && typeof data === "string") {
            setToken(data);
        }

        // API retornou success: false — trata como erro
        if (success === false) {
            return Promise.reject({
                message: message ?? "Erro desconhecido",
                response,
            });
        }

        return response;
    },
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem("access_token");
            window.location.href = "/login";
        }
        return Promise.reject(error);
    }
);
```

---

## Observações

- Notificações de feedback (sucesso/erro) são exibidas via `react-hot-toast` — o `<Toaster />` está registrado no `App.tsx`.
- A fonte **Nunito** é carregada via `@fontsource/nunito`.