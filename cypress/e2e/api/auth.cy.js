describe('Autenticacao - GET /users', () => {
  afterEach(() => {
    cy.cleanupTestData();
  });

  it('CN01: autenticacao valida retornando a lista de usuarios', () => {
    cy.gorestRequest({
      method: 'GET',
      endpoint: '/users',
      qs: { per_page: 10 },
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.be.an('array');
      expect(response.body.length).to.be.greaterThan(0);
      const [user] = response.body;
      expect(user).to.include.all.keys(
        'id',
        'name',
        'email',
        'gender',
        'status'
      );
      expect(user.id).to.be.a('number');
      expect(user.email).to.be.a('string');
    });
  });

  it('Cenario 1b: token valido tambem autoriza uma operacao de escrita', () => {
    cy.createTestUser().then((response) => {
      expect(response.status).to.eq(201);
      expect(response.body).to.have.property('id');
    });
  });

  it('CN02: autenticacao invalida (token invalido) e rejeitada com 401', () => {
    cy.gorestRequest({
      method: 'POST',
      endpoint: '/users',
      token: 'token-invalido-de-propositoxxx',
      body: { name: 'Nao Deve Ser Criado', email: 'nao.deve@example.com', gender: 'male', status: 'active' },
    }).then((response) => {
      expect(response.status).to.eq(401);
      expect(response.body).to.have.property('message');
    });
  });

  it('CN03: requisicao sem nenhum token e rejeitada com 401', () => {
    cy.gorestRequest({
      method: 'POST',
      endpoint: '/users',
      withAuth: false,
      body: { name: 'Sem Token', email: 'sem.token@example.com', gender: 'male', status: 'active' },
    }).then((response) => {
      expect(response.status).to.eq(401);
    });
  });
});
