import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    supportFile: 'packages/vue/tests/e2e/support/e2e.{js,jsx,ts,tsx}',
    specPattern: 'packages/vue/tests/e2e/specs/**/*.cy.{js,jsx,ts,tsx}',
    videosFolder: 'packages/vue/tests/e2e/videos',
    screenshotsFolder: 'packages/vue/tests/e2e/screenshots',
    baseUrl: 'http://localhost:5173',
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
