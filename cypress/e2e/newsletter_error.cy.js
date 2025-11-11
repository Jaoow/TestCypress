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
    }).as('subscribeRequestError');

    // 2. VISITAR A PÁGINA
    cy.visit('/newsletter.html');

    // Esperar a página carregar completamente
    cy.get('body').should('be.visible');

    // 3. AÇÃO DO USUÁRIO: Preencher e clicar
    cy.get('[data-cy="newsletter-email-input"]')
      .type('email.existente@exemplo.com');

    cy.get('[data-cy="newsletter-submit-button"]')
      .click();

    // 4. ESPERAR A INTEGRAÇÃO:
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