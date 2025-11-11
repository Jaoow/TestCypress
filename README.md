# Teste de Integração - Newsletter

Este projeto contém testes de integração end-to-end para um formulário de newsletter usando Cypress.

## Estrutura do Projeto

```
├── cypress/
│   ├── e2e/
│   │   ├── newsletter_success.cy.js    # Cenário de sucesso (cadastro bem-sucedido)
│   │   └── newsletter_error.cy.js      # Cenário de erro (email já cadastrado)
│   └── config.js                       # Configuração do Cypress
├── newsletter.html                     # Página HTML do formulário
├── package.json                        # Dependências e scripts
├── README.md                          # Este arquivo
└── ROTEIRO_IMPLEMENTACAO.md           # 📖 Guia passo a passo completo
```

## 📖 Roteiro de Implementação

Para um guia completo e passo a passo de como implementar estes testes do zero, consulte o arquivo [`ROTEIRO_IMPLEMENTACAO.md`](./ROTEIRO_IMPLEMENTACAO.md).

Este documento guia você através de:
- ✅ Configuração completa do projeto
- ✅ Instalação e configuração do Cypress
- ✅ Criação dos testes E2E
- ✅ Execução e validação
- ✅ Troubleshooting de problemas comuns

---

## Cenários de Teste

### ✅ Cenário de Sucesso (newsletter_success.cy.js)
- **Cenário**: Usuário cadastra um email válido na newsletter
- **API Mock**: Retorna status 201 (Created) com mensagem de sucesso
- **Verificação**: Mensagem "Obrigado por se cadastrar!" aparece em verde

### ❌ Cenário de Erro (newsletter_error.cy.js)
- **Cenário**: Usuário tenta cadastrar um email que já existe
- **API Mock**: Retorna status 409 (Conflict) com mensagem de erro
- **Verificação**: Mensagem "Este email já está cadastrado em nossa newsletter." aparece em vermelho

## Como Executar

### 1. Instalar dependências
```bash
npm install
```

### 2. Iniciar o servidor local
```bash
npm run serve
```
O servidor ficará disponível em `http://localhost:8000`

### 3. Executar os testes

#### Todos os testes:
```bash
npm test
```

#### Apenas testes da newsletter:
```bash
npm run test:newsletter
```

#### Interface gráfica do Cypress:
```bash
npm run test:open
```

## Funcionalidades Testadas

- ✅ Preenchimento do campo de email
- ✅ Submissão do formulário
- ✅ Interceptação de requisições API
- ✅ Exibição de mensagens de feedback
- ✅ Estilização condicional (sucesso/erro)
- ✅ Tratamento de respostas HTTP diferentes

## Tecnologias Utilizadas

- **Cypress**: Framework de testes E2E
- **http-server**: Servidor local para servir arquivos estáticos
- **Tailwind CSS**: Framework CSS para estilização
- **JavaScript ES6+**: Lógica do frontend