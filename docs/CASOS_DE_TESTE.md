## Casos de Teste

### 1. Cenário de Erro - Email Já Cadastrado
**Arquivo:** `cypress/e2e/newsletter_error.cy.js`

- **Objetivo:** Verificar erro ao tentar cadastrar email já existente.
- **Passos:** Mock API (409), visitar página, preencher email, submeter, aguardar resposta, verificar mensagem de erro na UI.

### 2. Cenário de Sucesso - Cadastro Bem-Sucedido
**Arquivo:** `cypress/e2e/newsletter_success.cy.js`

- **Objetivo:** Verificar sucesso no cadastro de email.
- **Passos:** Mock API (201), visitar página, preencher email, submeter, aguardar resposta, verificar mensagem de sucesso na UI.

## Estrutura dos Testes
Padrão AAA: Arrange (mocks e visita), Act (ações do usuário), Assert (verificação da UI).

## Tecnologias
- Cypress para testes e2e.
- Mocks com `cy.intercept`.
- Seletores `data-cy`.

## Execução
- `npm run test` (headless)
- `npx cypress open` (GUI)