const { randomUser, randomPost, randomComment } = require('./data-factory');

Cypress.Commands.add('gorestRequest', (options) => {
  const {
    method,
    endpoint,
    body,
    qs,
    token = Cypress.env('GOREST_TOKEN'),
    withAuth = true,
    failOnStatusCode = false,
  } = options;

  const headers = withAuth && token ? { Authorization: `Bearer ${token}` } : {};

  const performRequest = () =>
    cy.request({
      method,
      url: `${Cypress.env('apiUrl')}${endpoint}`,
      body,
      qs,
      headers,
      failOnStatusCode,
    });

  return performRequest().then((response) => {
    if (response.status === 429) {
      // Backoff simples: aguarda e tenta novamente uma unica vez.
      cy.wait(3000);
      return performRequest();
    }
    return cy.wrap(response);
  });
});

Cypress.Commands.add('createTestUser', (overrides = {}) => {
  const payload = randomUser(overrides);

  return cy.gorestRequest({
    method: 'POST',
    endpoint: '/users',
    body: payload,
  }).then((response) => {
    if (response.status === 201) {
      const ids = Cypress.env('createdUserIds') || [];
      Cypress.env('createdUserIds', [...ids, response.body.id]);
    }
    return cy.wrap(response);
  });
});

Cypress.Commands.add('createTestPost', (userId, overrides = {}) => {
  const payload = randomPost(userId, overrides);

  return cy.gorestRequest({
    method: 'POST',
    endpoint: '/posts',
    body: payload,
  }).then((response) => {
    if (response.status === 201) {
      const ids = Cypress.env('createdPostIds') || [];
      Cypress.env('createdPostIds', [...ids, response.body.id]);
    }
    return cy.wrap(response);
  });
});


Cypress.Commands.add('createTestComment', (postId, overrides = {}) => {
  const payload = randomComment(postId, overrides);

  return cy.gorestRequest({
    method: 'POST',
    endpoint: '/comments',
    body: payload,
  }).then((response) => {
    if (response.status === 201) {
      const ids = Cypress.env('createdCommentIds') || [];
      Cypress.env('createdCommentIds', [...ids, response.body.id]);
    }
    return cy.wrap(response);
  });
});

Cypress.Commands.add('cleanupTestData', () => {
  const commentIds = Cypress.env('createdCommentIds') || [];
  const postIds = Cypress.env('createdPostIds') || [];
  const userIds = Cypress.env('createdUserIds') || [];

  commentIds.forEach((id) => {
    cy.gorestRequest({ method: 'DELETE', endpoint: `/comments/${id}` });
  });
  postIds.forEach((id) => {
    cy.gorestRequest({ method: 'DELETE', endpoint: `/posts/${id}` });
  });
  userIds.forEach((id) => {
    cy.gorestRequest({ method: 'DELETE', endpoint: `/users/${id}` });
  });

  Cypress.env('createdCommentIds', []);
  Cypress.env('createdPostIds', []);
  Cypress.env('createdUserIds', []);
});
