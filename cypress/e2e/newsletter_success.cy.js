/**
 * Teste de Integração - Cenário de Sucesso (Cadastro Bem-Sucedido)
 *
 * Objetivo:
 * Garantir que, quando o usuário preenche o formulário e
 * a API retorna sucesso, a mensagem correta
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
    cy.visit('/newsletter.html');

    // Esperar a página carregar completamente
    cy.get('body').should('be.visible');

    // 3. AÇÃO DO USUÁRIO: Preencher e clicar
    cy.get('[data-cy="newsletter-email-input"]')
      .type('teste@exemplo.com');

    cy.get('[data-cy="newsletter-submit-button"]')
      .click();

    // 4. ESPERAR A INTEGRAÇÃO:
    cy.wait('@subscribeRequest');

    // 5. VERIFICAÇÃO:
    // A UI reagiu corretamente à resposta da API?
    // Verificamos se a mensagem de sucesso apareceu.
    cy.get('[data-cy="newsletter-feedback-message"]')
      .should('be.visible') // Está visível?
      .and('contain', 'Obrigado por se cadastrar!'); // Contém o texto certo?
  });
});