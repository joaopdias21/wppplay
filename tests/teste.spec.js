const { test, expect, chromium } = require('@playwright/test');

test('Abrir WhatsApp já logado com Persistent Context', async () => {
  // Abre o navegador usando SEMPRE a mesma pasta!
  const context = await chromium.launchPersistentContext('meuPerfil', {
    headless: false,
    viewport: null,
    args: ['--start-maximized']
  });

  const page = context.pages()[0] || await context.newPage();

  await page.goto('https://web.whatsapp.com');

  // Agora deve aparecer direto logado
  await expect(page.locator('#pane-side')).toBeVisible({ timeout: 120000 });

 // await page.waitForTimeout(5000);

  // Espera o input aparecer
const input = page.getByRole('textbox').first();
await expect(input).toBeVisible({ timeout: 20000 });

// Aguarda 7s
//await page.waitForTimeout(7000);

// Digita
await input.fill('Colmeia Beta');

// Aguarda 2s
//await page.waitForTimeout(2000);

// Clica no primeiro gridcell
await page.getByRole('gridcell').first().click();
const tb = page.getByRole('textbox').last();
await tb.fill('RESET');
await tb.press('Enter');
// Aguarda 6s
await page.waitForTimeout(6000);

});
