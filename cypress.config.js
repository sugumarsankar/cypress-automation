const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: 'okw9m4',
  e2e: {
    baseUrl:"https://playground.bondaracademy.com/",
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
  defaultCommandTimeout:10000,
  pageLoadTimeou:5000,
  video:true,
  viewportHeight: 720,
  viewportWidth:1280
});
