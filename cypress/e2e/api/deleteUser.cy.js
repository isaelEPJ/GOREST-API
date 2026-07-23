describe('Cenario 7 - Remocao e validacao pos-exclusao', () => {
  it('remove um usuario e confirma que ele deixa de existir (404 na consulta seguinte)', () => {
    cy.createTestUser().then((createResponse) => {
      const user = createResponse.body;

      cy.gorestRequest({
        method: 'DELETE',
        endpoint: `/users/${user.id}`,
      }).then((deleteResponse) => {
        expect(deleteResponse.status).to.eq(204);

        cy.gorestRequest({
          method: 'GET',
          endpoint: `/users/${user.id}`,
        }).then((getResponse) => {
          expect(getResponse.status).to.eq(404);
        });
      });
    });
  });

  it('tentar excluir novamente o mesmo usuario (ja excluido) retorna 404', () => {
    cy.createTestUser().then((createResponse) => {
      const user = createResponse.body;

      cy.gorestRequest({ method: 'DELETE', endpoint: `/users/${user.id}` }).then(() => {
        cy.gorestRequest({ method: 'DELETE', endpoint: `/users/${user.id}` }).then((secondDelete) => {
          expect(secondDelete.status).to.eq(404);
        });
      });
    });
  });
});
