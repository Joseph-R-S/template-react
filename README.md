# React + Vite

Este template fornece uma configuração inicial de React com Vite, atualização de módulos em tempo de desenvolvimento e regras do ESLint.

Dois plugins oficiais estão disponíveis:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) usa [Oxc](https://oxc.rs).
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) usa [SWC](https://swc.rs/).

## React Compiler

O React Compiler não está habilitado devido ao seu impacto no desempenho do desenvolvimento e da compilação. Para adicioná-lo, consulte a [documentação](https://react.dev/learn/react-compiler/installation).

## Ampliando a configuração do ESLint

Para aplicações em produção, considere usar TypeScript com regras de lint que verifiquem os tipos. Consulte o [template TypeScript](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) para integrar TypeScript e [`typescript-eslint`](https://typescript-eslint.io) ao projeto.

## Componentes reutilizáveis

Este template foi criado para agilizar o desenvolvimento de interfaces.

## Composição do layout

O layout reutilizável está separado em componentes independentes:

- `src/layouts/AppShell.jsx` compõe a estrutura geral e recebe navegação, perfil e conteúdo por props.
- `src/components/layout/Sidebar.jsx`, `Header.jsx` e `MobileNavigation.jsx` são componentes configuráveis de apresentação.
- O tema permanece isolado em `src/contexts/ThemeContext.jsx` e é consumido por `useTheme`.
- `src/layouts/MainLayout.jsx` oferece um layout de rotas configurável, sem depender de autenticação, API ou regras de negócio.
- `src/layouts/DemoLayout.jsx` conecta navegação, tema e saída da sessão de demonstração ao layout.

Para outro projeto, reutilize `MainLayout` ou `AppShell` e substitua o layout e a autenticação de demonstração pelas integrações do projeto.

A navegação móvel exibe até três atalhos e reúne os demais itens no botão **Mais**. A prop `mobileNavigationItems` permite escolher a ordem dos atalhos; os outros itens de `navigationItems` continuam disponíveis em **Mais**. Filtre previamente os itens que o usuário não deve acessar.

## Rotas

As rotas existentes são `/login`, `/` e `/dashboard`. A rota inicial protegida redireciona para `/dashboard`; endereços não cadastrados exibem uma página 404. Para cada novo módulo, crie sua tela, declare a rota em `src/routes/AppRoutes.jsx` e configure a navegação e os controles de acesso na integração do projeto.

## Testes

Execute `npm test` para verificar o login, a proteção das rotas e o comportamento da sessão. Os testes usam Vitest e jsdom, sem precisar de backend.

## Configuração por ambiente

Copie `.env.example` para `.env.local` e ajuste as variáveis para cada projeto ou ambiente:

- `VITE_APP_NAME`: nome exibido no login, no menu e no título da página (padrão: `Template`).
- `VITE_APP_LOGO`: URL ou caminho público da imagem usada no login e no menu. Sem ela, é exibida a inicial do nome.
- `VITE_APP_FAVICON`: URL ou caminho público do ícone da aba (padrão: `favicon.svg` da pasta `public`).
- `VITE_API_URL`: URL HTTP(S) da API, como `https://api.example.com/v1`, ou caminho absoluto para um proxy na mesma origem, como `/api`.

Coloque imagens locais em `public` e use caminhos acessíveis pelo navegador. Reinicie o servidor de desenvolvimento após alterar as variáveis; no build, elas são incorporadas ao frontend. Não coloque segredos em variáveis `VITE_`.

O modo de demonstração `admin`/`admin` funciona sem backend nem `VITE_API_URL`. As chamadas à API exigem uma URL configurada e informam erro explícito quando ela está ausente ou é inválida. O cliente HTTP não adiciona tokens nem trata sessões automaticamente: cada projeto deve implementar a autenticação e os controles de acesso conforme seu backend. A autenticação local é apenas uma demonstração e deve ser substituída antes do uso em produção.
