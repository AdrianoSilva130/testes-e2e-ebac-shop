const { defineConfig } = require('cypress')

module.exports = defineConfig({
  reporter: '@reportportal/agent-js-cypress',
  reporterOptions: {
    apiKey: 'Token_O6NuMckVSNmbgHDhldwtaKGPGmJI_efOyqHoFaoNlH_7AcXLzheRELx-4hIdsmuF',
    endpoint: 'https://demo.reportportal.io/api/v1',
    project: 'adrianosilva130_personal',
    launch: 'Testes em Cypress',
    description: 'Testes EBAC'
  },
  e2e: {
    baseUrl: 'http://lojaebac.ebaconline.art.br/',
    specPattern: 'cypress/integration/**/*.js',
    supportFile: 'cypress/support/index.js',
    setupNodeEvents(on, config) {
      return config
    },
    allowCypressEnv: false
  }
})
