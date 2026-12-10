# React + TypeScript + Vite

## Instâncias da API

Antes de entrar, o usuário escolhe entre Estudantes, Profissionais da saúde e
Musculação. Configure os endereços das APIs com estas variáveis de ambiente:

- `VITE_API_URL_ESTUDANTES`
- `VITE_API_URL_PROFISSIONAIS_SAUDE`
- `VITE_API_URL_MUSCULACAO`

Se uma URL específica não estiver definida, a aplicação usa `VITE_API_URL` como
fallback (ou `http://localhost:8080` quando ela também não estiver definida).
As variáveis são incorporadas ao frontend durante o build.

As sugestões de saúde mental também usam a rota específica da instância:

- Estudantes: `/sugestoes-estudante/{usuarioId}`
- Profissionais da saúde: `/sugestoes-profissional-saude/{usuarioId}`
- Musculação: `/sugestoes-musculacao/{usuarioId}`

As operações de detalhe acrescentam o identificador da solicitação ao final da
rota.

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `oxlint-tsgolint` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
