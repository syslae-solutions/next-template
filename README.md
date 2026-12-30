# next-template

Template oficial para sistemas web da organização. Este repositório define a arquitetura, convenções e padrões que devem ser seguidos em todos os projetos Next.js. Modificações pontuais são permitidas desde que a estrutura central e as convenções aqui descritas sejam preservadas.

---

## Sumário

- [Tecnologias](#tecnologias)
- [Configuração do Ambiente](#configuração-do-ambiente)
- [Estrutura de Pastas](#estrutura-de-pastas)
- [Arquitetura de Rotas](#arquitetura-de-rotas)
- [Camada de API](#camada-de-api)
- [Domínios](#domínios)
- [Autenticação e Sessão](#autenticação-e-sessão)
- [Controle de Permissões](#controle-de-permissões)
- [Gerenciamento de Estado (TanStack Query)](#gerenciamento-de-estado-tanstack-query)
- [Formulários](#formulários)
- [Componentes de UI](#componentes-de-ui)
- [Hooks Customizados](#hooks-customizados)
- [Utilitários](#utilitários)
- [Estilização e Temas](#estilização-e-temas)
- [Convenções de Código](#convenções-de-código)
- [Scripts Disponíveis](#scripts-disponíveis)

---

## Tecnologias

| Tecnologia           | Versão | Finalidade                       |
| -------------------- | ------ | -------------------------------- |
| Next.js              | 16.x   | Framework principal (App Router) |
| React                | 19.x   | Biblioteca de UI                 |
| TypeScript           | 5.x    | Tipagem estática                 |
| TailwindCSS          | 4.x    | Estilização                      |
| shadcn/ui + Radix UI | -      | Componentes de UI acessíveis     |
| TanStack Query       | 5.x    | Gerenciamento de estado e cache  |
| NextAuth.js          | 4.x    | Autenticação                     |
| React Hook Form      | 7.x    | Gerenciamento de formulários     |
| Zod                  | 4.x    | Validação de schemas             |
| Sonner               | 2.x    | Notificações toast               |
| date-fns             | 4.x    | Manipulação de datas             |
| Recharts             | 2.x    | Gráficos                         |
| Lucide React         | -      | Ícones                           |

---

## Configuração do Ambiente

### 1. Instalar dependências

```bash
pnpm install
```

### 2. Variáveis de ambiente

Copie o arquivo de exemplo e preencha os valores:

```bash
cp env.example .env.local
```

| Variável                        | Obrigatória | Descrição                                                 |
| ------------------------------- | ----------- | --------------------------------------------------------- |
| `NEXTAUTH_SECRET`               | Sim         | Segredo para assinar os tokens JWT do NextAuth            |
| `NEXTAUTH_URL`                  | Sim         | URL base da aplicação (ex: `http://localhost:3000/login`) |
| `NEXT_PUBLIC_MODE`              | Sim         | Modo de execução: `dev`, `demo` ou `prod`                 |
| `NEXT_PUBLIC_API_DEV_BASE_URL`  | Sim         | URL base da API em desenvolvimento                        |
| `NEXT_PUBLIC_API_DEMO_BASE_URL` | Sim         | URL base da API em demonstração                           |
| `NEXT_PUBLIC_API_PROD_BASE_URL` | Sim         | URL base da API em produção                               |

A variável `NEXT_PUBLIC_MODE` controla qual URL de API será utilizada em runtime, tanto no cliente quanto no servidor. Os valores aceitos são validados via Zod em `src/env.ts` — a aplicação lanca um erro explícito na inicialização se qualquer variável estiver ausente ou inválida.

### 3. Iniciar o servidor de desenvolvimento

```bash
pnpm dev
```

---

## Estrutura de Pastas

```
src/
├── api/                    # Camada de comunicação com a API externa
│   ├── client.ts           # fetchClient — chamadas no lado do cliente
│   ├── server.ts           # fetchServer — chamadas no lado do servidor (RSC / Server Actions)
│   ├── config.ts           # Seleciona a URL base conforme NEXT_PUBLIC_MODE
│   ├── error.ts            # Classe HandleError — normalização de erros
│   └── types.ts            # Interfaces compartilhadas de resposta da API
│
├── app/
│   ├── (private)/          # Rotas protegidas (requer autenticação)
│   │   ├── layout.tsx      # Layout com sidebar e header
│   │   ├── dashboard/
│   │   └── events/         # Exemplo de módulo completo (listagem, detalhe, criar, editar)
│   ├── (public)/           # Rotas públicas (landing page, login)
│   ├── api/auth/           # Handler do NextAuth
│   ├── forbidden/          # Página 403
│   ├── unauthorized/       # Página 401
│   ├── global-error.tsx    # Error boundary global
│   ├── globals.css         # Estilos globais e tokens de design
│   └── layout.tsx          # Layout raiz (providers, metadata, fonte)
│
├── assets/                 # Imagens e assets estáticos importáveis
│
├── components/
│   ├── can/                # Controle de acesso por permissão
│   │   ├── client.tsx      # <CanClient> — uso em Client Components
│   │   └── server.tsx      # <CanServer> — uso em Server Components
│   ├── form/
│   │   ├── containers/     # Wrappers de formulário (Sheet, Global, Step)
│   │   └── controllers/    # Campos controlados pelo React Hook Form
│   ├── sidebar/            # Componentes do layout da área privada
│   ├── pagination/         # Componente de paginação incremental
│   └── ui/                 # Componentes base do shadcn/ui (não editar diretamente)
│
├── domains/                # Comunicação e contratos da API por domínio
│   ├── auth/               # Login, tipos de usuário, permissões (enums)
│   ├── events/             # Exemplo: types, client.ts, server.ts, actions.ts
│   ├── tags/
│   └── general/
│
├── env.ts                  # Validação e exportação das variáveis de ambiente via Zod
├── fonts.ts                # Configuração das fontes Google (Inter, Unbounded)
│
├── hooks/
│   ├── use-debounce.ts
│   ├── use-mobile.ts
│   ├── use-paginated-list.ts   # Hook de listagem infinita com TanStack Query
│   └── use-server-action.ts    # Hook para Server Actions com feedback automático
│
├── lib/
│   ├── next-auth/auth.ts   # Configuração do NextAuth (authOptions, getServerSession)
│   ├── shadcn/utils.ts     # Utilitário cn() para merge de classes Tailwind
│   ├── tanstack-query/     # Configuração do QueryClient, chaves e métodos
│   └── toast/              # Configuração e wrappers do Sonner
│
├── providers/              # Providers React (Auth, Query, Theme)
│
├── proxy.ts                # Middleware de autenticação de rotas (proxy.ts = middleware.ts)
│
├── types/
│   ├── next-auth.d.ts      # Extensão de tipos da sessão do NextAuth
│   └── params.ts           # Tipos de parâmetros de rota (params, searchParams)
│
└── utils/
    ├── date.ts             # Formatação de datas
    ├── mask.ts             # Máscaras de input
    ├── permissions.ts      # Mapa de rotas/permissões e funções auxiliares
    ├── queries.ts          # Codificação de query strings
    ├── regex.ts            # Padrões de expressão regular reutilizáveis
    └── text.ts             # Utilitários de texto
```

---

## Arquitetura de Rotas

O projeto usa **Route Groups** do App Router para separar contextos sem afetar a URL:

- `(public)/` — Rotas acessíveis sem autenticação: `/`, `/login`
- `(private)/` — Rotas que exigem sessão ativa. O layout deste grupo renderiza a sidebar e o header.

### Proxy (Middleware)

O arquivo `src/proxy.ts` (equivalente ao `middleware.ts` do Next.js) protege as rotas:

```ts
// src/proxy.ts
const publicRoutes: PublicRoute[] = [
  { path: "/login", whenAuthed: "redirect" }, // redireciona para /dashboard se autenticado
  { path: "/", whenAuthed: "not-redirect" }, // permanece acessível mesmo autenticado
];
```

- Usuários **não autenticados** em rotas privadas são redirecionados para `/login`.
- Usuários **autenticados** em `/login` são redirecionados para `/dashboard`.

Para adicionar novas rotas públicas, inclua-as no array `publicRoutes` de `src/proxy.ts`.

### Convenção de Páginas

Cada módulo concentra a página e os componentes que só ela usa. Os componentes
são agrupados por contexto (formulário, listagem, detalhes…):

```
app/(private)/[modulo]/
├── components/
│   ├── form/
│   │   ├── create.tsx          # Formulário de criação
│   │   ├── update.tsx          # Formulário de edição
│   │   └── helpers.ts          # Schema, valores padrão e tipos do formulário
│   └── list/
│       ├── table.tsx           # Tabela/listagem
│       └── helpers.tsx         # Colunas, constantes e tipos da listagem
└── page.tsx
```

Quando o módulo tem páginas internas (detalhe, criação, edição), a listagem
vai para um route group `(list)` e cada página ganha sua pasta, todas com o
mesmo formato (`page.tsx`, `loading.tsx` quando necessário e `components/`
próprio):

```
app/(private)/users/
├── (list)/
│   ├── components/
│   │   ├── table.tsx
│   │   └── helpers.tsx
│   └── page.tsx                # /users
├── [id]/
│   ├── components/
│   ├── page.tsx                # /users/[id]
│   └── update/
│       ├── components/
│       └── page.tsx            # /users/[id]/update
├── create/
│   ├── components/
│   └── page.tsx                # /users/create
└── components/                 # Só o que é compartilhado entre as páginas do módulo
```

Veja as regras completas em [Organização por contexto](#organização-por-contexto).

---

## Camada de API

Toda comunicação com a API externa passa **obrigatoriamente** por `src/api/client.ts` ou `src/api/server.ts`. Nunca chame `fetch` diretamente em páginas ou componentes.

### `fetchClient` — Client Components

```ts
// src/domains/events/client.ts
import { fetchClient } from "@/api/client";

export async function getEvents(params) {
  const data = await fetchClient<ApiResponsePaginated<Event[]>>(
    `/events${queryString}`
  );
  return data;
}
```

- Obtém o token JWT via `getSession()` (next-auth/react)
- Realiza logout automático em respostas `401`
- Lança `HandleError` tipado em respostas `403` e outros erros

### `fetchServer` — Server Components e Server Actions

```ts
// src/domains/events/server.ts
import { fetchServer } from "@/api/server";

export async function getEventById(id: string) {
  const { data } = await fetchServer<ApiResponse<EventDetails>>(
    `/events/${id}`
  );
  return data;
}
```

- Obtém o token JWT via `getServerSession()` (next-auth)
- Redireciona para `/unauthorized` em `401` quando há sessão ativa
- Usa o `env` validado via Zod para obter a URL base

### Regra para leituras e mutações

- Listagens interativas devem usar `client.ts`, `fetchClient` e TanStack Query.
- Leituras em `server.ts` são usadas somente quando o dado precisa ser obtido
  em Server Component, durante a renderização no servidor ou em uma fronteira
  exclusivamente server-side.
- Toda mutação `POST`, `PUT`, `PATCH` ou `DELETE` deve ser uma Server Action em
  `actions.ts`, usando `fetchServer`.
- Client Components executam mutações exclusivamente pelo hook
  `useServerAction`.
- O formulário ou componente dono da ação mantém o `useServerAction`; a
  listagem apenas lê dados e abre as ações disponíveis.

### Tipos de resposta

```ts
// src/api/types.ts

interface ApiResponse<T> {
  status: string;
  message: string;
  data: T;
}

interface ApiResponsePaginated<T> {
  status: number;
  message: string;
  data: T;
  pagination: Pagination;
}

interface ApiResponseError {
  message: string;
  code: number;
  status: string;
  timestamp: string;
}
```

---

## Domínios

Cada entidade atendida pela API possui sua própria pasta em
`src/domains/[entidade]/`. Essa pasta é a fronteira da comunicação com a API,
não um destino genérico para toda lógica relacionada à funcionalidade.

Devem permanecer no domínio somente requests, tipos do contrato, construtores
de rota e helpers usados diretamente para montar, interpretar ou normalizar
requests e responses. Auxiliares de apresentação, formatação, mapas, tabelas ou
estado de componentes não pertencem ao domínio. Se usados por uma única rota ou
componente, devem ficar em um `helpers.ts` próximo ao consumidor; se forem
realmente compartilhados por múltiplos consumidores, devem ficar em
`src/utils`.

Os arquivos previstos são:

| Arquivo      | Responsabilidade                                                    |
| ------------ | ------------------------------------------------------------------- |
| `types.ts`   | Interfaces e enums TypeScript da entidade                           |
| `client.ts`  | Funções de leitura para Client Components (usa `fetchClient`)       |
| `server.ts`  | Funções de leitura para Server Components (usa `fetchServer`)       |
| `actions.ts` | Server Actions para mutações (POST, PUT, DELETE) com `"use server"` |
| `enums.ts`   | Enumerações específicas do domínio                                  |
| `routes.ts`  | Construtores de caminhos usados pelas requests                      |

### Exemplo: criando um novo domínio

```ts
// src/domains/products/types.ts
export interface Product {
  id: string;
  name: string;
  price: number;
}
export interface CreateProduct {
  name: string;
  price: number;
}

// src/domains/products/server.ts
import { fetchServer } from "@/api/server";
import { ApiResponse } from "@/api/types";
import { Product } from "./types";

export async function getProductById(id: string) {
  const { data } = await fetchServer<ApiResponse<Product>>(`/products/${id}`);
  return data;
}

// src/domains/products/actions.ts
("use server");
import { fetchServer } from "@/api/server";
import { ApiResponse, ApiResponseError } from "@/api/types";
import { CreateProduct, Product } from "./types";

export async function createProduct(body: CreateProduct) {
  try {
    return await fetchServer<ApiResponse<Product>>("/products", {
      method: "POST",
      body,
    });
  } catch (error) {
    return error as ApiResponseError;
  }
}
```

---

## Autenticação e Sessão

A autenticação é feita via **NextAuth.js v4** com `CredentialsProvider`, utilizando estratégia **JWT**.

- **Duração da sessão:** 7 dias
- **Página de login:** `/login`
- **Informações na sessão:** `id`, `email`, `name`, `permissions`, `token` (JWT da API)

### Acessar a sessão

```ts
// Em Server Components / Server Actions
import { getServerSession } from "@/lib/next-auth/auth";
const session = await getServerSession();

// Em Client Components
import { useSession } from "next-auth/react";
const { data: session } = useSession();
```

> Sempre importe `getServerSession` de `@/lib/next-auth/auth` (wrapper interno), não diretamente do `next-auth`.

### Extensão de tipos

O arquivo `src/types/next-auth.d.ts` estende os tipos padrão da sessão para incluir `permissions` e `token`. Ao adicionar novos campos ao token JWT, atualize este arquivo.

---

## Controle de Permissões

O sistema usa um enum `Permission` definido em `src/domains/auth/enums.ts`. As permissões são armazenadas na sessão e checadas em tempo de execução.

### Componentes `<Can>`

Use os componentes `<CanServer>` e `<CanClient>` para renderização condicional baseada em permissão:

```tsx
// Em Server Components
import { CanServer } from "@/components/can/server";
import { Permission } from "@/domains/auth/enums";

<CanServer permission={Permission.createUser}>
  <Button>Criar evento</Button>
</CanServer>;

// Em Client Components
import { CanClient } from "@/components/can/client";

<CanClient
  permission={Permission.deleteUser}
  fallback={<span>Sem acesso</span>}
>
  <DeleteButton />
</CanClient>;
```

Ambos aceitam `permission` como valor único ou array. Quando array, **todas** as permissões precisam estar presentes (lógica `AND`).

### Mapa de rotas e permissões

`src/utils/permissions.ts` mantém o mapeamento entre rotas e permissões necessárias. Ao adicionar um novo módulo, inclua sua entrada neste arquivo:

```ts
// src/utils/permissions.ts
export const routePermissionsMap = {
  "/products": {
    view: Permission.viewProducts,
    create: Permission.createProducts,
    update: Permission.updateProducts,
    delete: Permission.deleteProducts,
  },
};
```

---

## Gerenciamento de Estado em APIs (TanStack Query)

### Query Keys

Todas as chaves de query são centralizadas em `src/lib/tanstack-query/keys.ts`.

```ts
// src/lib/tanstack-query/keys.ts
const eventsKeys = {
  all: ["events"] as const,
  lists: () => [...eventsKeys.all, "list"] as const,
  list: (params?: Record<string, unknown>) =>
    [...eventsKeys.lists(), params ?? {}] as const,
  details: () => [...eventsKeys.all, "detail"] as const,
  detail: (id: string) => [...eventsKeys.details(), id] as const,
};
```

### Listagem com paginação incremental

Use o hook `usePaginatedList` para listas com "carregar mais":

```tsx
import { usePaginatedList } from "@/hooks/use-paginated-list";
import { queryKey } from "@/lib/tanstack-query/keys";
import { getEvents } from "@/domains/events/client";

const {
  items,
  total,
  currentTotal,
  fetchNextPage,
  hasNextPage,
  isFetchingNextPage,
} = usePaginatedList({
  queryKey: [queryKey.events.list(params)],
  queryFn: ({ pageParam }) => getEvents({ page: pageParam }),
});
```

### Invalidar/refazer queries após mutação

Nunca chame `queryClient.invalidateQueries` ou `queryClient.refetchQueries`
direto nem use `useQueryClient` em componentes. Use as funções de
`src/lib/tanstack-query/methods.ts`, sempre com as chaves de `queryKeys`:

```ts
import { invalidateQuery, refetchQuery } from "@/lib/tanstack-query/methods";
import { queryKeys } from "@/lib/tanstack-query/keys";

await invalidateQuery(queryKeys.events.all);
await refetchQuery(queryKeys.events.lists());
```

Em mutações, prefira as opções `invalidateQueries` e `refetchQueries` do
`useServerAction`, que já chamam essas funções.

### Regras de dados

| Situação                        | Use                                                                | Não use                                  |
| ------------------------------- | ------------------------------------------------------------------ | ---------------------------------------- |
| Mutação (POST/PUT/PATCH/DELETE) | Server Action em `actions.ts` + `useServerAction`                  | `useMutation` direto, `fetch` no cliente |
| Leitura no cliente              | `useQuery` de `@/hooks/use-query` / `usePaginatedList`             | `useQuery` de `@tanstack/react-query`    |
| Atualizar cache                 | `invalidateQuery` / `refetchQuery` de `lib/tanstack-query/methods` | `useQueryClient().invalidateQueries`     |
| Chave de query                  | `queryKeys.[recurso].all/lists/list/details/detail`                | Arrays escritos à mão (`["events", id]`) |

- Desestruture o resultado no próprio `useQuery`, renomeando `data` para o
  significado do domínio: `const { data: event, isLoading } = useQuery(...)`.
- Após uma mutação, invalide `queryKeys.[recurso].all`: isso atualiza listas e
  detalhes do recurso de uma vez.
- Somente `src/hooks/use-query.ts`, `src/hooks/use-server-action.ts`,
  `src/hooks/use-paginated-list.ts`, `src/lib/tanstack-query/` e
  `src/providers/` importam diretamente de `@tanstack/react-query`. Garanta isso
  no ESLint com `no-restricted-imports`:

```js
{
  files: ["src/**/*.{ts,tsx}"],
  ignores: ["src/hooks/**", "src/lib/tanstack-query/**", "src/providers/**"],
  rules: {
    "no-restricted-imports": ["error", {
      paths: [{
        name: "@tanstack/react-query",
        importNames: ["useQuery", "useMutation", "useQueryClient"],
        message: "Use useQuery/useServerAction de @/hooks e as funções de @/lib/tanstack-query/methods.",
      }],
    }],
  },
}
```

---

## Formulários

Todos os formulários usam **React Hook Form** com campos controlados da pasta `src/components/form/controllers/`.

### Hook `useServerAction`

Wrapper sobre `useMutation` do TanStack Query que integra automaticamente o feedback de toast (sucesso/erro) com Server Actions:

```tsx
import { useServerAction } from "@/hooks/use-server-action";
import { createEvent } from "@/domains/events/actions";

const { mutateAsync, isPending } = useServerAction<Event, CreateEvent>({
  mutationFn: (data) => createEvent(data),
  onSuccess: async () => {
    await refetchQuery([queryKeys.events.lists()]);
    router.back();
  },
  // successMessage e errorMessage são opcionais; por padrão usa a mensagem retornada pela API
});
```

### Padrão para formulários de edição

Desestruture somente o que o formulário usa:

```tsx
const {
  control,
  handleSubmit,
  formState: { isDirty, isSubmitting },
} = useForm<UpdateEvent>({
  defaultValues: {
    ...getEventDefaultValues(event),
    date: toDateInput(event.date),
  },
});
```

Em edições, o botão de envio deve permanecer desabilitado enquanto não houver
alterações ou enquanto a ação estiver em andamento:

```tsx
<Button disabled={!isDirty || isSubmitting} loading={isSubmitting}>
  Salvar alterações
</Button>
```

Use spread somente quando as estruturas forem compatíveis. Entidades completas
da API podem conter ID, auditoria e relações que não pertencem ao payload do
formulário; nesses casos, use um helper próximo ao formulário para selecionar
os campos editáveis. Mapeamentos extensos de opções também devem sair do JSX e
ir para `helpers.ts` quando isso melhorar leitura ou reutilização.

## Gerenciamento de Estado Local Persistente (Zustand + LocalStorage)

### Controladores disponíveis

| Componente                 | Uso                       |
| -------------------------- | ------------------------- |
| `ControlledInput`          | Campo de texto simples    |
| `ControlledTextarea`       | Área de texto             |
| `ControlledSelect`         | Seleção única             |
| `ControlledMultiSelect`    | Seleção múltipla          |
| `ControlledCombobox`       | Combobox com busca        |
| `ControlledCheckbox`       | Checkbox                  |
| `ControlledSwitch`         | Toggle switch             |
| `ControlledDatePicker`     | Seletor de data           |
| `ControlledDateTimePicker` | Seletor de data e hora    |
| `ControlledImages`         | Upload de imagem(ns)      |
| `ControlledInputCurrency`  | Campo monetário           |
| `ControlledArrayInput`     | Lista de inputs dinâmicos |

Todos recebem `name`, `control` e `rules` (regras do React Hook Form).

### Containers de formulário

- `GlobalForm` — Wrapper padrão para formulários de página inteira
- `FormSheet` — Formulário dentro de um `Sheet` lateral
- `StepProgressBar` — Formulário multi-etapas com barra de progresso

---

## Componentes de UI

Os componentes em `src/components/ui/` são provenientes do **shadcn/ui** e não devem ser editados diretamente. Para customizações, crie um componente wrapper.

Para adicionar novos componentes do shadcn:

```bash
pnpm dlx shadcn@latest add [component-name]
```

---

## Hooks Customizados

| Hook               | Descrição                                      |
| ------------------ | ---------------------------------------------- |
| `useServerAction`  | Mutações com Server Actions + toast automático |
| `usePaginatedList` | Listagem infinita com TanStack Query           |
| `useDebounce`      | Debounce de valor para buscas                  |
| `useMobile`        | Detecta se o viewport é mobile                 |

---

## Utilitários

| Arquivo                | Funções exportadas                                                                 |
| ---------------------- | ---------------------------------------------------------------------------------- |
| `utils/date.ts`        | Formatação de datas com `date-fns` e suporte a timezone                            |
| `utils/mask.ts`        | Máscaras de CPF, CNPJ, telefone, CEP                                               |
| `utils/permissions.ts` | `hasPermission`, `getRoutePermission`, `routePermissionsMap`, `permissionsModules` |
| `utils/queries.ts`     | `encodeQueryString` — monta query strings sem parâmetros nulos                     |
| `utils/regex.ts`       | Padrões regex: URL, Instagram, Facebook, email, etc.                               |
| `utils/text.ts`        | Utilitários de manipulação de strings                                              |
| `lib/shadcn/utils.ts`  | `cn()` — merge de classes Tailwind com `clsx` + `tailwind-merge`                   |

---

## Estilização e Temas

### Tokens de design

As variáveis CSS são definidas em `src/app/globals.css` usando `oklch`. O projeto suporta modo claro e escuro via `next-themes`.

Os tokens seguem o padrão do shadcn/ui: `--background`, `--foreground`, `--primary`, `--secondary`, `--muted`, `--destructive`, `--success`, `--warning`, `--info`, `--border`, `--ring`, entre outros.

### Tipografia

Fontes configuradas em `src/fonts.ts`:

- **Inter** — Fonte padrão do corpo (`font-sans`)
- **Unbounded** — Fonte de destaque/títulos (variável `--font-unbounded`)

### Responsividade

O `globals.css` inclui breakpoints globais de fonte:

- `≤ 1550px` → `font-size: 90%`
- `≤ 1000px` → `font-size: 85%`

---

## Convenções de Código

### Nomenclatura de arquivos

- Componentes React: `kebab-case.tsx` (ex: `events-list.tsx`)
- Hooks: `use-nome-do-hook.ts`
- Utilitários e funções: `kebab-case.ts`
- Enums e tipos: `types.ts` / `enums.ts` dentro do domínio

### Nomenclatura de funções e variáveis

- Funções: `camelCase` (ex: `getEventById`, `createEvent`)
- Componentes: `PascalCase` (ex: `EventsList`, `CanServer`)
- Constantes e enums: `PascalCase` para o enum, `camelCase` para variáveis

### Organização por contexto

O código deve ser limpo, modular e separado por responsabilidade. As regras
abaixo valem para rotas, componentes compartilhados e utilitários.

**1. Componente cresceu? Ganha uma pasta.** Um componente começa como um único
arquivo. Quando fica grande demais ou passa a ter subcomponentes, ele vira uma
pasta com o mesmo nome, com um `index.tsx` como ponto de entrada:

```
map/
├── components/
│   ├── controls/
│   │   ├── zoom.tsx
│   │   └── layers.tsx
│   ├── header/
│   │   ├── index.tsx
│   │   └── search.tsx
│   └── vehicle/
│       ├── index.tsx
│       ├── marker.tsx
│       └── popup.tsx
├── helpers.ts                  # Constantes, mocks e tipos usados só no mapa
├── loading.tsx                 # Skeleton do mapa
└── index.tsx                   # Componente principal (ponto de entrada)
```

Quem importa continua usando `@/…/map`, sem conhecer a estrutura interna.

**2. `helpers.ts` guarda o que é local ao contexto.** Constantes, mocks, tipos,
schemas e funções auxiliares usados apenas dentro de uma pasta ficam em um
`helpers.ts` (ou `helpers.tsx`, quando retornam JSX, como colunas de tabela)
nessa mesma pasta. Não exporte nada de um `helpers.ts` para fora do seu
contexto: se outro módulo precisar, o código deve subir para `src/utils`,
`src/components` ou para o domínio.

**3. `utils/` é separado por assunto.** Cada arquivo reúne utilidades de um
único tema, e funções novas entram no arquivo do seu tema:

| Arquivo    | Conteúdo                                          |
| ---------- | ------------------------------------------------- |
| `text.ts`  | Tudo de texto: capitalização, slug, truncamento…  |
| `date.ts`  | Tudo de data: formatação, conversões, intervalos… |
| `mask.ts`  | Máscaras de input                                 |
| `array.ts` | Agrupamento, ordenação e utilidades de listas     |

Não crie arquivos genéricos como `utils.ts`, `helpers/index.ts` ou `common.ts`.

**4. Onde cada coisa fica.**

| O que é                                    | Onde fica                                            |
| ------------------------------------------ | ---------------------------------------------------- |
| Usado por um único componente/rota         | Na pasta do consumidor (`components/`, `helpers.ts`) |
| Componente reutilizado por vários módulos  | `src/components/[nome]/`                             |
| Função pura reutilizada por vários módulos | `src/utils/[assunto].ts`                             |
| Request, contrato e enum da API            | `src/domains/[entidade]/`                            |

**5. Arquivos pequenos e com um propósito.** Prefira vários arquivos curtos com
nomes claros (`create.tsx`, `table.tsx`, `marker.tsx`) a um único arquivo com
muitos componentes internos.

### Imports

Use sempre o alias `@/` para imports absolutos:

```ts
// Correto
import { fetchServer } from "@/api/server";

// Incorreto
import { fetchServer } from "../../api/server";
```

### Separação de responsabilidades

| Camada                    | Onde fica                       | Regra                                         |
| ------------------------- | ------------------------------- | --------------------------------------------- |
| Busca server-side         | `domains/[entidade]/server.ts`  | Usa `fetchServer`, chamado em RSC             |
| Busca client-side         | `domains/[entidade]/client.ts`  | Usa `fetchClient`, chamado via TanStack Query |
| Mutações                  | `domains/[entidade]/actions.ts` | `"use server"`, chamado via `useServerAction` |
| Lógica de UI              | `app/[rota]/components/`        | Componentes específicos da página             |
| Componentes reutilizáveis | `components/`                   | Sem lógica de domínio                         |

### Testes sob demanda

Não crie arquivos de teste permanentes sem solicitação explícita. Quando um
teste temporário for útil para validar uma implementação, remova-o antes de
finalizar a tarefa.

### Formatação

O projeto usa **Prettier**. O build (`pnpm build`) executa a formatação automaticamente. Para verificar manualmente:

```bash
pnpm format        # verifica
pnpm format:fix    # corrige
```

---

## Scripts Disponíveis

| Script            | Descrição                                          |
| ----------------- | -------------------------------------------------- |
| `pnpm dev`        | Inicia o servidor de desenvolvimento com Turbopack |
| `pnpm build`      | Formata o código e gera o build de produção        |
| `pnpm start`      | Inicia o servidor de produção                      |
| `pnpm lint`       | Executa o ESLint                                   |
| `pnpm format`     | Verifica a formatação com Prettier                 |
| `pnpm format:fix` | Corrige a formatação com Prettier                  |

## Cargos e permissões por tenant

Cada usuário pode ter um cargo. Sem cargo, não há acesso aos módulos protegidos. O seed cria o cargo editável Administrador com todas as permissões. O nome do cargo não concede acesso.

Cadastre um cargo em Cargos, selecione as permissões e atribua-o em Usuários. Para atribuir cargos na edição, selecione Editar e Atribuir cargos em Usuários. As telas incluem a visualização dos módulos correspondentes ao salvar. A API valida o acesso atual a cada requisição. Para atualizar os menus, entre novamente.
