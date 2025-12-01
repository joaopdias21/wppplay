const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  use: {
    headless: false,
    locale: 'pt-BR',
    storageState: 'tests/whatsapp-session.json',

    timezoneId: 'America/Sao_Paulo',
    viewport: null,
    launchOptions: {
      args: ['--start-maximized']
    }
  }
});
