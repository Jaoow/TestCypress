# 🚀 Roteiro de Implementação: Testes E2E da Newsletter

**Cenário Inicial**: Você tem apenas o arquivo `newsletter.html` e precisa criar testes E2E completos do zero.

---

## 📋 **Pré-requisitos**

- Node.js instalado (versão 16 ou superior)
- npm instalado
- Arquivo `newsletter.html` existente

---

## 🛠️ **Passo 1: Configurar o Projeto**

### 1.1 Criar package.json
```bash
npm init -y
```

### 1.2 Instalar dependências
```bash
npm install --save-dev cypress http-server
```

### 1.3 Verificar estrutura inicial
```
📁 TestCypress/
├── 📄 newsletter.html
└── 📄 package.json (criado)
```

---

## ⚙️ **Passo 2: Configurar Cypress**

### 2.1 Criar estrutura de diretórios
```bash
mkdir -p cypress/e2e
```

### 2.2 Criar arquivo de configuração
**Arquivo**: `cypress.config.js`
```javascript
const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://localhost:8000',
    supportFile: false,
    specPattern: 'cypress/e2e/**/*.cy.js'
  }
})
```

### 2.3 Adicionar scripts no package.json
```json
{
  "scripts": {
    "test": "cypress run",
    "test:newsletter": "cypress run --spec 'cypress/e2e/newsletter*.cy.js'",
    "test:open": "cypress open",
    "serve": "http-server -p 8000 --cors"
  }
}
```

---

## 🧪 **Passo 3: Criar Teste de Sucesso**

### 3.1 Criar arquivo do teste
**Arquivo**: `cypress/e2e/newsletter_simples.cy.js`

```javascript
// cypress/e2e/newsletter_simples.cy.js

/**
 * Teste de Integração - Cenário de Sucesso (Cadastro Bem-Sucedido)
 *
 * Objetivo:
 * Garantir que, quando o usuário preenche o formulário e
 * a API (simulada) retorna sucesso, a mensagem correta
 * é exibida na tela.
 */
describe('Formulário de Newsletter - Cenário de Sucesso', () => {

  it('Deve exibir mensagem de sucesso ao cadastrar', () => {

    // 1. MOCK DA API:
    // Intercepta a chamada POST e retorna uma resposta de sucesso.
    // Isso isola o teste do back-end real.
    cy.intercept('POST', '/api/newsletter', {
      statusCode: 201, // 201 Created (Sucesso)
      body: { message: 'Sucesso!' }
    }).as('subscribeRequest'); // 'as' cria um apelido (alias)

    // 2. VISITAR A PÁGINA
    // Vai até a página onde o formulário está.
    cy.visit('/newsletter.html');

    // Wait for the page to load
    cy.get('body').should('be.visible');

    // 3. AÇÃO DO USUÁRIO: Preencher e clicar
    // Simula o usuário interagindo com o DOM.
    cy.get('[data-cy="newsletter-email-input"]')
      .type('teste@exemplo.com');

    cy.get('[data-cy="newsletter-submit-button"]')
      .click();

    // 4. ESPERAR A INTEGRAÇÃO:
    // Espera a chamada de API (@subscribeRequest) acontecer.
    // Isso garante que o front-end fez a requisição.
    cy.wait('@subscribeRequest');

    // 5. VERIFICAÇÃO:
    // A UI reagiu corretamente à resposta da API?
    // Verificamos se a mensagem de sucesso apareceu.
    cy.get('[data-cy="newsletter-feedback-message"]')
      .should('be.visible') // Está visível?
      .and('contain', 'Obrigado por se cadastrar!'); // Contém o texto certo?
  });
});
```

---

## 🧪 **Passo 4: Criar Teste de Erro**

### 4.1 Criar arquivo do teste de erro
**Arquivo**: `cypress/e2e/newsletter_error.cy.js`

```javascript
// cypress/e2e/newsletter_error.cy.js

/**
 * Teste de Integração - Cenário de Erro (Email Já Cadastrado)
 *
 * Objetivo:
 * Garantir que, quando o usuário tenta cadastrar um email que já existe,
 * a API retorna erro e a mensagem apropriada é exibida na tela.
 */
describe('Formulário de Newsletter - Cenário de Erro', () => {

  it('Deve exibir mensagem de erro quando email já está cadastrado', () => {

    // 1. MOCK DA API - CENÁRIO DE ERRO:
    // Intercepta a chamada POST e retorna uma resposta de erro.
    // Simula o caso onde o email já está cadastrado (409 Conflict).
    cy.intercept('POST', '/api/newsletter', {
      statusCode: 409, // 409 Conflict - Email já cadastrado
      body: {
        error: 'Este email já está cadastrado em nossa newsletter.'
      }
    }).as('subscribeRequestError'); // 'as' cria um apelido (alias)

    // 2. VISITAR A PÁGINA
    // Vai até a página onde o formulário está.
    cy.visit('/newsletter.html');

    // Wait for the page to load
    cy.get('body').should('be.visible');

    // 3. AÇÃO DO USUÁRIO: Preencher e clicar
    // Simula o usuário interagindo com o DOM.
    cy.get('[data-cy="newsletter-email-input"]')
      .type('email.existente@exemplo.com');

    cy.get('[data-cy="newsletter-submit-button"]')
      .click();

    // 4. ESPERAR A INTEGRAÇÃO:
    // Espera a chamada de API (@subscribeRequestError) acontecer.
    // Isso garante que o front-end fez a requisição.
    cy.wait('@subscribeRequestError');

    // 5. VERIFICAÇÃO:
    // A UI reagiu corretamente à resposta de erro da API?
    // Verificamos se a mensagem de erro apareceu.
    cy.get('[data-cy="newsletter-feedback-message"]')
      .should('be.visible') // Está visível?
      .and('contain', 'Este email já está cadastrado em nossa newsletter.') // Contém o texto de erro certo?
      .and('have.class', 'bg-red-100') // Tem a classe de erro (vermelho)?
      .and('have.class', 'text-red-800'); // Tem a classe de texto vermelho?
  });
});
```

---

## ▶️ **Passo 5: Executar os Testes**

### 5.1 Iniciar o servidor (Terminal 1)
```bash
npm run serve
```

### 5.2 Executar os testes (Terminal 2)
```bash
npm run test:newsletter
```

### 5.3 Resultado esperado
```
✔ newsletter_error.cy.js     - Cenário de Erro
✔ newsletter_success.cy.js   - Cenário de Sucesso

All specs passed! (2 tests, 2 passing)
```

---

## 📁 **Estrutura Final do Projeto**

```
📁 TestCypress/
├── 📄 package.json
├── 📄 cypress.config.js
├── 📄 README.md
├── 📄 newsletter.html
└── 📁 cypress/
    └── 📁 e2e/
        ├── 📄 newsletter_simples.cy.js  # Cenário de sucesso
        └── 📄 newsletter_error.cy.js    # Cenário de erro
```

---

## 🎯 **Cenários Testados**

### ✅ Cenário de Sucesso
- **Input**: Email válido
- **API Mock**: Status 201 + mensagem de sucesso
- **Verificação**: Mensagem verde "Obrigado por se cadastrar!"

### ❌ Cenário de Erro
- **Input**: Email já cadastrado
- **API Mock**: Status 409 + mensagem de erro
- **Verificação**: Mensagem vermelha "Este email já está cadastrado..."

---

## 🔧 **Comandos Úteis**

```bash
# Executar todos os testes
npm test

# Executar apenas testes da newsletter
npm run test:newsletter

# Abrir interface gráfica do Cypress
npm run test:open

# Iniciar servidor local
npm run serve
```

---

## ✅ **Checklist de Validação**

- [ ] `newsletter.html` existe e está funcional
- [ ] `package.json` criado com dependências corretas
- [ ] `cypress.config.js` configurado com baseUrl
- [ ] Estrutura `cypress/e2e/` criada
- [ ] Teste de sucesso criado e funcionando
- [ ] Teste de erro criado e funcionando
- [ ] Servidor rodando na porta 8000
- [ ] Todos os testes passando

---

## 🚨 **Possíveis Problemas e Soluções**

### ❌ Erro: "Cypress could not verify that this server is running"
**Solução**: Certifique-se de que o servidor está rodando (`npm run serve`) antes de executar os testes.

### ❌ Erro: "Expected to find element: `[data-cy="newsletter-email-input"]`"
**Solução**: Verifique se o `newsletter.html` tem os atributos `data-cy` corretos nos elementos.

### ❌ Erro: "listen EADDRINUSE: address already in use 0.0.0.0:8000"
**Solução**: Mate o processo usando a porta 8000: `lsof -ti:8000 | xargs kill -9`

---

## 🎉 **Conclusão**

Seguindo este roteiro, você terá um conjunto completo de testes E2E que cobrem:
- ✅ Cadastro bem-sucedido
- ❌ Tratamento de erros
- 🔄 Interceptação de APIs
- 🎨 Validação de UI/UX

**Tempo estimado**: 15-20 minutos</content>
