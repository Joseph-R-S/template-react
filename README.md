# Template React

Base para projetos com React, Vite e Tailwind CSS: layout responsivo, navegação, rotas e tema claro/escuro.

## Começando

Use Node.js 22.22.2 ou superior na versão 22, 24.15.0 ou superior na versão 24, ou 26+ e npm:

```sh
npm install
npm run dev
```

O endereço local aparece no terminal. Outros comandos:

```sh
npm test          # testes
npm run lint      # análise estática
npm run build     # produção em dist/
npm run preview   # visualizar o build localmente
```

## Personalização

- Edite `src/config.js` para alterar nome, iniciais, descrição e itens de navegação. Ajuste também o título inicial em `index.html` e o ícone em `public/favicon.svg`.
- Adicione telas e suas rotas em `src/App.jsx`; mantenha a navegação em `src/config.js` sincronizada com as rotas.
- O tema inicial segue o sistema quando não há preferência salva; o botão permite alterná-lo e a escolha fica no armazenamento local do navegador.
- Configure o servidor de produção para retornar `index.html` nas rotas da aplicação, permitindo acesso direto e atualização das páginas.

Este template **não implementa autenticação nem permissões**. Cada projeto deve implementar e validar autenticação e autorização no backend, além de criar suas próprias telas, dados e testes. Ocultar links ou rotas no frontend não protege recursos.
