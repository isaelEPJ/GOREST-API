describe('Cenario 4 - Consulta e atualizacao parcial (PATCH)', () => {
  let existingUser;

  beforeEach(() => {
    cy.createTestUser().then((response) => {
      existingUser = response.body;
    });
  });

  afterEach(() => {
    cy.cleanupTestData();
  });

  it('consulta o usuario recem-criado por id', () => {
    cy.gorestRequest({
      method: 'GET',
      endpoint: `/users/${existingUser.id}`,
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.id).to.eq(existingUser.id);
      expect(response.body.name).to.eq(existingUser.name);
    });
  });

  it('atualiza parcialmente apenas o campo "status", preservando os demais', () => {
    const novoStatus = existingUser.status === 'active' ? 'inactive' : 'active';

    cy.gorestRequest({
      method: 'PATCH',
      endpoint: `/users/${existingUser.id}`,
      body: { status: novoStatus },
    }).then((patchResponse) => {
      expect(patchResponse.status).to.eq(200);
      expect(patchResponse.body.status).to.eq(novoStatus);

      // Campos nao enviados no PATCH devem permanecer inalterados.
      expect(patchResponse.body.name).to.eq(existingUser.name);
      expect(patchResponse.body.email).to.eq(existingUser.email);
    });
  });

  it('atualizacao parcial com dado invalido retorna 422 e nao altera o recurso', () => {
    cy.gorestRequest({
      method: 'PATCH',
      endpoint: `/users/${existingUser.id}`,
      body: { gender: 'invalido' },
    }).then((patchResponse) => {
      expect(patchResponse.status).to.eq(422);

      cy.gorestRequest({
        method: 'GET',
        endpoint: `/users/${existingUser.id}`,
      }).then((getResponse) => {
        expect(getResponse.body.gender).to.eq(existingUser.gender);
      });
    });
  });
});
