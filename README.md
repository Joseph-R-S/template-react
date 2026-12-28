# Template Frontend React

Template em português para iniciar interfaces web com React 19 e Vite 8. Inclui autenticação de demonstração, rotas protegidas, layout responsivo, tema claro/escuro e componentes reutilizáveis. O projeto usa JavaScript e JSX, Tailwind CSS 4 e React Router 7; não inclui backend.

## Primeiros passos

Requisitos: Node.js e npm. Recomenda-se Node.js 24 LTS; o Vite 8 exige Node 20.19+ ou 22.12+, e ferramentas de desenvolvimento podem ter requisitos mais restritos (como Node 22.13+ na linha 22).

```bash
npm ci
npm run dev
```

Abra a URL exibida no terminal (por padrão, `http://localhost:5173`). Para acessar o painel de demonstração, use **`admin`** tanto como usuário quanto como senha. O login funciona sem backend e sem configurar a API.

## Comandos disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento com atualização automática. |
| `npm run build` | Gera a versão de produção em `dist/`. |
| `npm run preview` | Serve localmente a versão gerada por `npm run build`. |
| `npm run lint` | Executa o ESLint no projeto. |
| `npm test` | Executa os testes uma vez com Vitest e jsdom. |

Os testes em `tests/` cobrem autenticação e rotas, identidade visual e configuração da API, localização de mensagens e layout/navegação. Não exigem backend. Para rodar apenas um arquivo, use, por exemplo, `npm test -- tests/auth-routes.test.jsx`.

## Estrutura do projeto

```text
public/             Arquivos estáticos e favicon
src/
  components/
    layout/         Sidebar, Header e MobileNavigation
    ui/             Componentes reutilizáveis por categoria
  config/           Identidade visual da aplicação
  contexts/         Provedor e hook do tema
  features/         Páginas organizadas por funcionalidade
    auth/           Login e proteção de rotas
    dashboard/      Painel de demonstração
  hooks/            useApi para operações HTTP
  layouts/          AppShell, MainLayout e DemoLayout
  routes/           Declaração de rotas e página 404
  services/         Cliente HTTP Axios
  utils/            Sessão de demonstração e utilitários de formulários
tests/              Testes automatizados
```

### Componentes e layout

- `src/layouts/AppShell.jsx` compõe a estrutura e recebe navegação, perfil e conteúdo por props.
- `src/layouts/MainLayout.jsx` oferece um layout de rotas configurável: usa o `Outlet` do React Router por padrão e aceita `children` ou `outletContext`.
- `src/layouts/DemoLayout.jsx` conecta navegação, tema e saída da sessão de demonstração ao layout. Para outro projeto, reutilize `MainLayout` ou `AppShell` e substitua a integração de demonstração pelas regras do projeto.
- `src/components/layout/` contém `Sidebar.jsx`, `Header.jsx` e `MobileNavigation.jsx`. A navegação móvel mostra até três atalhos e reúne os demais itens em **Mais**. A prop `mobileNavigationItems` permite escolher a ordem dos atalhos; os outros itens de `navigationItems` continuam disponíveis em **Mais**. Filtre previamente os itens que o usuário não deve acessar.
- `src/components/ui/` inclui formulários (`Button`, `Input`, `InputPassword`, `Select`, `Checkbox`, `Textarea`, `ImageInput`, `FormCard` e `LoginForm`), modais (`Modal` e `ConfirmationModal`), notificações, abas, tabela de dados e componentes de exibição (`Badge`, `EmptyState`, `Skeleton` e `StatCard`).
- O tema é gerenciado por `src/contexts/ThemeContext.jsx` e consumido por `useTheme` (`src/contexts/useTheme.js`). A preferência é salva no `localStorage`; sem preferência salva, o tema inicial segue o sistema. No layout de demonstração, a opção está no menu do perfil.

### Rotas e autenticação

| Rota | Comportamento |
| --- | --- |
| `/login` | Tela pública de login. |
| `/` | Rota protegida; redireciona para `/dashboard`. |
| `/dashboard` | Painel protegido que exibe uma mensagem de boas-vindas. |
| Outras rotas | Exibem a página 404, inclusive sem sessão. |

Sem sessão, o acesso a uma rota protegida redireciona para `/login`. O login de demonstração grava uma flag no `localStorage`; a opção **Sair** remove apenas essa flag. Não há validação no servidor nem emissão de tokens. Substitua a autenticação e os controles de acesso antes de usar em produção.

Para adicionar um módulo, crie a página em `src/features/`, declare a rota em `src/routes/AppRoutes.jsx` e configure a navegação e as permissões na integração do projeto. Como o React Router usa `BrowserRouter`, configure o servidor de produção para servir `index.html` nas rotas do frontend (fallback de SPA).

## Configuração por ambiente

Copie `.env.example` para `.env.local` e ajuste as variáveis para cada projeto ou ambiente:

```bash
cp .env.example .env.local
```

No PowerShell, use `Copy-Item .env.example .env.local`.

| Variável | Descrição |
| --- | --- |
| `VITE_APP_NAME` | Nome exibido no login, no menu e no título da página. Padrão: `Template`. |
| `VITE_APP_LOGO` | URL ou caminho público da imagem usada no login e no menu. Sem ela, é exibida a inicial do nome. |
| `VITE_APP_FAVICON` | URL ou caminho público do ícone da aba. Padrão: `favicon.svg` da pasta `public`. |
| `VITE_API_URL` | URL HTTP(S) da API, como `https://api.example.com/v1`, ou caminho absoluto para um proxy na mesma origem, como `/api`. |

Coloque imagens locais em `public/` e use caminhos acessíveis pelo navegador, como `/logo.png`. Reinicie o servidor de desenvolvimento após alterar as variáveis. No build, elas são incorporadas ao frontend: **não coloque segredos em variáveis `VITE_`**.

### Cliente HTTP

`src/services/api.js` exporta uma instância Axios; `src/hooks/useApi.jsx` fornece `fetchAll` (também chamado `fetchData`), `getById`, `create`, `update` e `deleteData`, além de `data`, `loading` e `error`. As chamadas exigem `VITE_API_URL`; URLs ausentes ou inválidas geram erro explícito antes de enviar a requisição. O cliente não adiciona tokens nem trata sessões automaticamente: cada projeto deve implementar autenticação e controles de acesso conforme seu backend. Configure CORS na API ou use um proxy na mesma origem quando necessário.
