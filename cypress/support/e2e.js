import 'cypress-mochawesome-reporter/register';
import './commands';

before(() => {
  const token = Cypress.env('GOREST_TOKEN');
  if (!token) {
    throw new Error(
      'GOREST_TOKEN nao configurado. Defina via `CYPRESS_GOREST_TOKEN` ' +
      'ou copie cypress.env.json.example para cypress.env.json com um ' +
      'token valido gerado em https://gorest.co.in/my-account/access-tokens'
    );
  }
});
