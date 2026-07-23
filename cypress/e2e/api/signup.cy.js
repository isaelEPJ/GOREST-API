describe('Cenario 3 - Criacao de usuario com dados dinamicos', () => {
  afterEach(() => {
    cy.cleanupTestData();
  });

  it('cria um usuario com dados unicos gerados a cada execucao e confirma persistencia', () => {
    cy.createTestUser().then((createResponse) => {
      expect(createResponse.status).to.eq(201);
      expect(createResponse.body).to.include.all.keys(
        'id',
        'name',
        'email',
        'gender',
        'status'
      );

      const createdUser = createResponse.body;

      cy.gorestRequest({
        method: 'GET',
        endpoint: `/users/${createdUser.id}`,
      }).then((getResponse) => {
        expect(getResponse.status).to.eq(200);
        expect(getResponse.body.id).to.eq(createdUser.id);
        expect(getResponse.body.email).to.eq(createdUser.email);
      });
    });
  });

  it('cria multiplos usuarios em sequencia sem colisao de e-mail', () => {
    cy.createTestUser().then((firstResponse) => {
      cy.createTestUser().then((secondResponse) => {
        expect(firstResponse.status).to.eq(201);
        expect(secondResponse.status).to.eq(201);
        expect(firstResponse.body.email).not.to.eq(secondResponse.body.email);
      });
    });
  });
});
