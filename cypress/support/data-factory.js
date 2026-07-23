const { faker } = require('@faker-js/faker');

/**
 * Gera um payload de usuario valido e unico a cada execucao, evitando
 * o erro 422 de e-mail duplicado (a base do GoRest e publica e
 * compartilhada por todos os candidatos/usuarios da API).
 */
function randomUser(overrides = {}) {
  const uniqueSuffix = `${Date.now()}.${Math.floor(Math.random() * 100000)}`;

  return {
    name: faker.person.fullName(),
    email: `qa.cypress.${uniqueSuffix}@example-tests.dev`,
    gender: faker.helpers.arrayElement(['male', 'female']),
    status: faker.helpers.arrayElement(['active', 'inactive']),
    ...overrides,
  };
}

/**
 * Gera um payload de post vinculado a um usuario.
 */
function randomPost(userId, overrides = {}) {
  return {
    user_id: userId,
    title: faker.lorem.sentence(6),
    body: faker.lorem.paragraph(),
    ...overrides,
  };
}

/**
 * Gera um payload de comentario vinculado a um post.
 */
function randomComment(postId, overrides = {}) {
  return {
    post_id: postId,
    name: faker.person.fullName(),
    email: faker.internet.email(),
    body: faker.lorem.sentence(),
    ...overrides,
  };
}

module.exports = { randomUser, randomPost, randomComment };
