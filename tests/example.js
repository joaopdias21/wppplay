const { test, expect } = require('@playwright/test');
 
 
async function validaDisparoAtivo(page) {
  const maxAttempts = 30;      // número máximo de tentativas
  const delay = 2000;          // 2 segundos entre tentativas
  let attempts = 0;
 
  while (attempts < maxAttempts) {
    attempts++;
 
    // Clica no refresh
    const refreshButton = page.locator('//mat-icon[contains(text(),"refresh")]');
    await refreshButton.click({ force: true });
 
    // Pega o último elemento da coluna de confirmação
    const lastConfirmation = page.locator('.cdk-column-confirmationType').last();
    await lastConfirmation.waitFor({ state: 'visible', timeout: 5000 });
    const text = (await lastConfirmation.textContent()).trim();
 
    // Pega a célula de horário da mesma linha
    const parentRow = lastConfirmation.locator('..'); // pai direto
    const confirmationTime = await parentRow.locator('.mat-column-clockTick').textContent();
 
    // Verifica se o texto atende à condição
    if (text.includes('recebido') || text.includes('Enviado pela Colmeia')) {
      console.log('✅ Validação OK:', text, '| Horário:', confirmationTime?.trim());
      return; // sai da função se condição atendida
    }
 
    // Se não encontrou, aguarda e tenta novamente
    await page.waitForTimeout(delay);
  }
 
  throw new Error('Erro ao realizar campanha ativa - Tempo limite excedido');
}
 
 
 
  const nameCampaignMassiva = 'Teste regressivo 2';
  const nameCampaignLongrun = 'Teste longrun 2';
 
 
// A função deve ser 'async' pois usa comandos 'await'
async function validaCampanhaCriada(page) {
  // 1. Definição dos Seletores
    const refreshButton = page.locator('mat-icon:has-text("refresh")');
    // Localiza a linha da tabela que contém o nome da campanha
    const campaignRow = page.locator('.list-item', { hasText: nameCampaignMassiva }).first();
    // Localiza o elemento de sucesso (a 'bolinha verde') DENTRO da linha da campanha
    const successIndicator = campaignRow.locator('.success');
 
    const maxAttempts = 60; // Máximo de 60 tentativas (aproximadamente 2 minutos)
    const pollInterval = 2000; // 2 segundos de espera entre as tentativas
 
    console.log(`Iniciando polling para campanha "${nameCampaignMassiva}". Máx. ${maxAttempts} tentativas.`);
 
    // 2. Loop de Polling
    for (let attempts = 1; attempts <= maxAttempts; attempts++) {
        // Clica no botão de refresh (força o clique)
        await refreshButton.click({ force: true });
        
        // Pequena pausa para o DOM atualizar
        await page.waitForTimeout(100);
 
        // Tenta esperar o indicador de sucesso ficar visível DENTRO do tempo de polling
        try {
            // Espera o localizador do sucesso aparecer na tela
            await successIndicator.waitFor({ state: 'visible', timeout: pollInterval - 100 });
            
            // Se o waitFor não lançar erro, o elemento está visível e a condição foi atendida
            console.log(`Status de sucesso detectado com sucesso na tentativa ${attempts}. ✅`);
            return; // Sai da função (sucesso)
 
        } catch (e) {
            // Se o waitForTimeout estourar, a condição não foi atendida.
            
            if (attempts === maxAttempts) {
                // Se for a última tentativa, lança o erro de timeout
                throw new Error(`Erro ao validar status da campanha: Tempo limite (${maxAttempts * (pollInterval / 1000)}s) excedido para "${nomeCampanha}".`);
            }
 
            // Apenas registra que a condição não foi atendida e o loop continuará
            // console.log(`Tentativa ${attempts} falhou. Re-tentando em ${pollInterval / 1000}s...`);
            // Não precisamos de outro waitForTimeout aqui, pois o tempo já foi consumido no `successIndicator.waitFor`
        }
    }
}
 
 
// Função para clicar no dia seguinte
async function agendarLongrun(page) {
    // 1. Clicar no primeiro botão switch
    const switchButton = page.locator('button[role="switch"]').first();
    await switchButton.click();
 
    // 2. Clicar no dia seguinte ao dia de hoje
    
    // a. Localiza o <span> que contém o dia de hoje.
    const todaySpan = page.locator('span.mat-calendar-body-today');
    //await page.waitForTimeout(5000);
 
    // b. Sobe para o pai (equivalente a .parents('td') se o td for o pai imediato ou o pai do pai).
    //    Usamos 'xpath=..' para subir um nível (assumindo que o <td> seja o pai imediato do <span>).
    //    Se for um componente com div intermediário, use 'xpath=../..'.
    const todayCell = todaySpan.locator('xpath=..');
 
    // c. Localiza o próximo irmão <td> (equivalente a .next() buscando um <td>).
    const nextDayButton = page.locator('span.mat-calendar-body-today')
                          .locator('xpath=../..') // SUBIR DOIS NÍVEIS
                          .locator('xpath=following-sibling::td[1]');
    // d. Clica no dia seguinte. O Playwright fará o auto-wait.
    await nextDayButton.click();
}
 
test('abrir o Google', async ({ page }) => {
  test.setTimeout(500000);
  const statusAgent = 'Ausente - hml 31/01';
 
  // DISPARO MASSIVO
  const nameCampaignMass = 'campanha qa';
  const nameActionCampaign = 'bullet points';
  const nameDatabase = 'teste joao forms 3';
 
 
// DISPARO longrun
  const nameShotCampaignLongrun = 'Campanhas Jessyy';
  const nameActionCampaignLongrun = 'disparo via longrunning';
  const nameDatabaseLongrun = 'NÃO MEXER [QA] - BD longrun';
 
        // Supondo que a página já esteja aberta
  const chatButton = page.locator('//span[contains(text(), "Chat")]');
  const activeCallButton = page.locator('//mat-icon[@data-mat-icon-name="active-call"]');
  const inputText = page.locator('input[type = text]');
  const clickContactActiveCall = page.locator('.mat-mdc-row > .cdk-column-name');
  const clickSerchActiveCall = page.locator('//mat-icon[contains(text(),"search")]')
  const listActiveCalls = page.locator('.ac-item-text')
  const clickSave = page.locator('//span[contains(text(),"Salvar")]')
  const menuStatus = page.locator('//mat-icon[@data-mat-icon-name="go-to-panel"]');
  const activeMenuStatus = page.locator('//span[contains(text(), "Ativo")]');
  const menuStatusAgent = page.locator('.drop-down_icon');
  const selectStatusAgent = page.locator(`//span[contains(text(),"${statusAgent}")]`);
  const confirmation = page.locator('.mdc-button--unelevated > .mdc-button__label > .action-button')
  const clickLogout = page.locator('//span[contains(text(), "Logout")]');
  const clickMenuCampaign = page.locator('.module-icon[style*="marketing.svg"]');
  const clickEnviarCampanha = page.locator('//span[contains(text(), "Enviar campanha")]');
  const clickCreate = page.locator('//mat-icon[contains(text(), "create")]');
  const addNameCampaign = page.locator('//mat-label[contains(text(), "Nome do envio")]');
  const clickActionCampaignMass = page.locator('//mat-label[contains(text(),"Ação de campanha")]');
  const waitPainelActionCampaign = page.locator('app-campaign-action-picker-dialog');
  const clickMenu = page.locator('//mat-icon[contains(text(),"menu")]');
  const searchCampaign = page.locator('//mat-label[contains(text(),"Procurar")]');
  const clickListCampaign = page.locator('.mdc-label > span' );
  const clickAdd = page.locator('//span[contains(text(),"Adicionar")]')
  const selectActionCampaign = page.locator('mat-list-option[role="option"]');
  const clickDatabase = page.locator('.mdc-label > span');
  const clickOnFire = page.locator('//span[contains(text(), "Disparar")]');
  const appAlertSuccess = page.locator('.app-alert-success');
  const clickRefresh = page.locator('//mat-icon[contains(text(), "refresh")]');
 
 
 
 
 
  const nameActiveCall = 'campanha joao ticket agente';
 
 
 
// Acessa a colmeia
  await page.goto('https://qa-app.colmeia.me');
 
  // Preenche login
  await page.locator('#mat-input-0').fill('qa@colmeia.cx');
  await page.locator('#mat-input-1').fill('Qa@team25');
 
  // Clica no botão de login
  await page.locator('.btn-submit').click();
 await chatButton.waitFor({ state: 'visible', timeout: 30000 })
  // Valida o login
  await expect(page).toHaveURL('https://qa-app.colmeia.me/dashboard/service-status/status');
 
//////////////////////////////////////////////////////////////  CHAMADA ATIVA   /////////////////////////////////////////////////////////////////////////
// Valida botao de chat visivel e clica
//   await chatButton.waitFor({ state: 'visible', timeout: 20000 });
//   await chatButton.click();
// // Clica no botao de chamada ativa
//   await activeCallButton.waitFor({ state: 'visible', timeout: 20000 });
//   await activeCallButton.click();
// // Adiciona alvo da chamada ativa
//   await inputText.nth(-1).fill('986883677');
// // Clica no contato inserido
//   await clickContactActiveCall.nth(-1).waitFor({ state: 'visible', timeout: 10000 });
//   await clickContactActiveCall.nth(-1).click();
// //Clica na lupa para pesquisar chamada ativa
//   await clickSerchActiveCall.nth(1).waitFor({ state: 'visible', timeout: 10000 });
//   await clickSerchActiveCall.nth(1).click({ force: true });
// // Procurar chamada ativa e clica nela
// // cria uma variavel para a lista de chamadas ativas e filtra pelo nome da chamada ativa, ve se possui 1 item e clica nele
//   await inputText.nth(-1).fill(nameActiveCall);
//   const callItem = listActiveCalls.filter({ hasText: nameActiveCall });
//   await expect(callItem).toHaveCount(1);
//   await callItem.waitFor({ state: 'visible', timeout: 10000 });
//   await callItem.click();
//   await clickSave.waitFor({ state: 'visible', timeout: 10000 });
//   await clickSave.click();
// // CLICA PARA IR AO MENU STATUS
//   await menuStatus.waitFor({ state: 'visible', timeout: 20000 });
//   await menuStatus.click();
 
// // CLICA PARA IR A ABA DE ATIVO
//   await activeMenuStatus.waitFor({ state: 'visible', timeout: 20000 });
//   await activeMenuStatus.click();
// // VALIDA O DISPARO ATIVO
//   await validaDisparoAtivo(page);
 
 
// //////////////////////////////////////////////////////////// LOGOUT AGENT///////////////////////////////////////////////////////////////////////////
 
//     await menuStatusAgent.click();
//     await selectStatusAgent.click();
//     //await confirmation.nth(-1).click({ force: true});
//    // URL exata (parte) da requisição
// const targetUrl = 'qa-api.colmeia.cx/v1/business/att.changeStatus';
 
// //-----------------------------------------------------------------------------------
 
// //1. Ação que dispara a requisição
// await confirmation.nth(-1).click({ force: true});
// // 2. Espera pela resposta 200 OK (ou qualquer sucesso)
// console.log(`Aguardando resposta de sucesso para a requisição: ${targetUrl}`);
// try {
//     await page.waitForResponse(response =>
//         // Verifica a URL E que o status é de sucesso (200 é < 400)
//         response.url().includes(targetUrl) && response.status() < 400
//     , {
//         timeout: 30000 // 30 segundos de tempo limite
//     });
//     console.log("Requisição de mudança de status concluída com sucesso (200 OK).");
// } catch (error) {
//     throw new Error(`Timeout ou falha ao esperar pela requisição de status: ${targetUrl}. Erro: ${error.message}`);
// }
//     await clickLogout.click({ force: true});
//     await confirmation.nth(-1).click({ force: true});
//     await clickLogout.waitFor({ state: 'hidden', timeout: 20000 });
 
 
// //////////////////////////////////////////////////////////// CHAMADA MASSIVA  ///////////////////////////////////////////////////////////////////////////
    
// CLICA NO MENU DE CAMPANHA E ENVIAR CAMPANHA
    await clickMenuCampaign.click();
    await clickEnviarCampanha.click();
// // CLICA EM CRIAR
//     await clickCreate.click({ force: true});
 
//     await page.waitForTimeout(5000);
 
// // ADICIONA O NOME DO DISPARO A SER FEITO
//     await addNameCampaign.fill(nameCampaignMassiva);
 
// // CLICA NA AÇÃO DE CAMPANHA PARA SELECIONAR A CAMPANHA E A AÇÃO
//     await clickActionCampaignMass.click();
//     await waitPainelActionCampaign.waitFor({ state: 'visible', timeout: 20000 });
//     await clickMenu.nth(-1).click({force:true});
//     await searchCampaign.fill(nameCampaignMass);
//     await clickListCampaign.filter({ hasText: nameCampaignMass }).nth(-1).click({ force: true});
//     await clickAdd.nth(-1).click({ force: true});
//     await selectActionCampaign.filter({ hasText: nameActionCampaign }).click({ force: true});
//     await clickSave.nth(-1).click();
// // CLICA NO MENU PARA ADICIONAR O BANCO DE DADOS
//     await clickMenu.nth(1).click();
// // SELECIONA O BANCO DE DADOS
//     await clickDatabase.filter({ hasText: nameDatabase }).click();
//     await clickAdd.nth(-1).click({ force: true});
// // CLICA EM DISPARAR
//     await clickOnFire.click();
// // VALIDA O JOB DE SUCESSO
//     await appAlertSuccess.waitFor({ state: 'visible', timeout: 35000 });
// // VALIDA SE O DISPARO TEVE SUCESSO E TEVE AO MENOS 1 ALVO
//     await validaCampanhaCriada(page);
 
 
//////////////////////////////////////////////////////////// LONGRUN  ///////////////////////////////////////////////////////////////////////////
 
  await clickCreate.click({ force: true});
 
    await page.waitForTimeout(5000);
 
// ADICIONA O NOME DO DISPARO A SER FEITO
    await addNameCampaign.fill(nameCampaignLongrun);
 
// CLICA NA AÇÃO DE CAMPANHA PARA SELECIONAR A CAMPANHA E A AÇÃO
    await clickActionCampaignMass.click();
    await waitPainelActionCampaign.waitFor({ state: 'visible', timeout: 20000 });
    await clickMenu.nth(-1).click({force:true});
    await searchCampaign.fill(nameShotCampaignLongrun);
    await clickListCampaign.filter({ hasText: nameShotCampaignLongrun }).nth(-1).click({ force: true});
    await clickAdd.nth(-1).click({ force: true});
    await selectActionCampaign .filter({ hasText: nameActionCampaignLongrun }).click({ force: true});
    await clickSave.nth(-1).click();
 
    // AGENDA O DISPARO
    await agendarLongrun(page);
 
    // clica em salvar
    await clickSave.nth(-1).click();
    
// CLICA NO MENU PARA ADICIONAR O BANCO DE DADOS
    await clickMenu.nth(1).click();
// SELECIONA O BANCO DE DADOS
    await clickDatabase .filter({ hasText: nameDatabaseLongrun }).click();
    await clickAdd.nth(-1).click({ force: true});
 
 
 
// CLICA EM DISPARAR
    await clickOnFire.click();
 
  await appAlertSuccess.waitFor({ state: 'visible', timeout: 160000 });
 
});
 