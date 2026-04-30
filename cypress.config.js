const { defineConfig } = require("cypress");
const allureWriter = require("@shelex/cypress-allure-plugin/writer");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://www.saucedemo.com",
    specPattern: "cypress/e2e/**/*.cy.js",
    supportFile: "cypress/support/e2e.js",
    viewportWidth: 1280,
    viewportHeight: 720,
    blockHosts: ["events.backtrace.io"],
    video: true,
    screenshotsFolder: "cypress/screenshots",
    videosFolder: "cypress/videos",
    defaultCommandTimeout: 8000,
    pageLoadTimeout: 120000,
    retries: {
      runMode: 1,
      openMode: 0
    },
    env: {
      standardUser: "standard_user",
      standardPassword: "secret_sauce",
      lockedUser: "locked_out_user",
      allure: true,
      grepFilterSpecs: true
    },
    setupNodeEvents(on, config) {
      allureWriter(on, config);
      return config;
    }
  }
});
