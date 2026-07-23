const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://gorest.co.in',
    specPattern: 'cypress/e2e/api/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
    video: true,
    screenshotOnRunFailure: true,
    defaultCommandTimeout: 10000,
    requestTimeout: 15000,
  
    
    retries: {
      runMode: 2,
      openMode: 0,
    },
    setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on);
      return config;
    },
  },

  env: {
    apiUrl: 'https://gorest.co.in/public/v2',
    // GOREST_TOKEN e sobrescrito via CYPRESS_GOREST_TOKEN (env var) ou
    // cypress.env.json (gitignored). Nunca commitar um token real.
    GOREST_TOKEN: '',
  },

  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
    reportDir: 'cypress/reports',
    overwrite: false,
    html: true,
    json: true,
    charts: true,
  },
});
